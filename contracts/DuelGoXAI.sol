// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title DuelGoXAI - Card Battle Game on Monad
/// @notice Card pack purchase, match recording, player stats, points & leaderboard
contract DuelGoXAI {
    // ============ Structs ============

    struct PlayerStats {
        uint256 wins;
        uint256 losses;
        uint256 points;
        uint8 highestLevel;
        uint8 currentLevel;
        uint256 totalMatches;
        uint256 cardPacksBought;
    }

    struct MatchResult {
        address player;
        uint8 level;
        bool won;
        bool vsAi;
        string aiModel;
        uint256 pointsEarned;
        uint256 timestamp;
    }

    // ============ Constants ============

    uint256 public constant CARD_PACK_PRICE = 0.01 ether;
    uint256 public constant CARDS_PER_PACK = 4;
    uint256 public constant TOTAL_CARD_TYPES = 36;
    uint256 public constant CAMPAIGN_WIN_POINTS = 10;
    uint256 public constant VS_AI_WIN_POINTS = 20;

    // ============ State ============

    address public owner;
    MatchResult[] public matches;
    mapping(address => PlayerStats) public playerStats;
    mapping(address => uint256[]) public playerMatchIds;
    mapping(address => uint256[]) public playerOwnedCards;
    mapping(address => bool) public hasStarterPack;
    address[] public players;
    mapping(address => bool) private isPlayer;

    // ============ Events ============

    event CardPackPurchased(address indexed player, uint256[] cardIds, uint256 price);
    event MatchRecorded(
        uint256 indexed matchId,
        address indexed player,
        uint8 level,
        bool won,
        bool vsAi,
        string aiModel,
        uint256 pointsEarned
    );
    event PlayerRegistered(address indexed player);

    // ============ Modifiers ============

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    // ============ Card Pack ============

    /// @notice Buy a card pack with MON. Each pack gives CARDS_PER_PACK random cards.
    function buyCardPack() external payable {
        require(msg.value >= CARD_PACK_PRICE, "Insufficient MON");

        _registerPlayer(msg.sender);

        // Generate pseudo-random card IDs based on block data
        uint256[] memory newCards = new uint256[](CARDS_PER_PACK);
        for (uint256 i = 0; i < CARDS_PER_PACK; i++) {
            uint256 rand = uint256(keccak256(abi.encodePacked(
                block.timestamp, block.prevrandao, msg.sender, playerStats[msg.sender].cardPacksBought, i
            )));
            uint256 cardId = rand % TOTAL_CARD_TYPES;
            // Skip card 25 (Wish card, not available in packs)
            if (cardId == 25) cardId = (cardId + 1) % TOTAL_CARD_TYPES;
            newCards[i] = cardId;
            playerOwnedCards[msg.sender].push(cardId);
        }

        playerStats[msg.sender].cardPacksBought++;
        if (!hasStarterPack[msg.sender]) {
            hasStarterPack[msg.sender] = true;
        }

        // Refund excess
        if (msg.value > CARD_PACK_PRICE) {
            payable(msg.sender).transfer(msg.value - CARD_PACK_PRICE);
        }

        emit CardPackPurchased(msg.sender, newCards, CARD_PACK_PRICE);
    }

    // ============ Match Recording ============

    /// @notice Record a match result on-chain
    function recordMatch(
        uint8 _level,
        bool _won,
        bool _vsAi,
        string calldata _aiModel
    ) external {
        require(hasStarterPack[msg.sender], "Buy a card pack first");

        _registerPlayer(msg.sender);

        uint256 pointsEarned = 0;
        if (_won) {
            pointsEarned = _vsAi ? VS_AI_WIN_POINTS : CAMPAIGN_WIN_POINTS;
        }

        uint256 matchId = matches.length;
        matches.push(MatchResult({
            player: msg.sender,
            level: _level,
            won: _won,
            vsAi: _vsAi,
            aiModel: _aiModel,
            pointsEarned: pointsEarned,
            timestamp: block.timestamp
        }));

        PlayerStats storage stats = playerStats[msg.sender];
        if (_won) {
            stats.wins++;
            stats.points += pointsEarned;
        } else {
            stats.losses++;
        }
        if (_level > stats.highestLevel) {
            stats.highestLevel = _level;
        }
        stats.currentLevel = _level;
        stats.totalMatches++;
        playerMatchIds[msg.sender].push(matchId);

        emit MatchRecorded(matchId, msg.sender, _level, _won, _vsAi, _aiModel, pointsEarned);
    }

    // ============ Views ============

    function getPlayerStats(address _player) external view returns (PlayerStats memory) {
        return playerStats[_player];
    }

    function getPlayerOwnedCards(address _player) external view returns (uint256[] memory) {
        return playerOwnedCards[_player];
    }

    function getPlayerMatches(address _player) external view returns (uint256[] memory) {
        return playerMatchIds[_player];
    }

    function getMatch(uint256 _matchId) external view returns (MatchResult memory) {
        return matches[_matchId];
    }

    function getTotalMatches() external view returns (uint256) {
        return matches.length;
    }

    function getTotalPlayers() external view returns (uint256) {
        return players.length;
    }

    /// @notice Get leaderboard sorted by points (top N)
    function getLeaderboard(uint256 _limit) external view returns (
        address[] memory addrs,
        uint256[] memory points,
        uint256[] memory wins,
        uint8[] memory levels
    ) {
        uint256 count = _limit > players.length ? players.length : _limit;
        addrs = new address[](count);
        points = new uint256[](count);
        wins = new uint256[](count);
        levels = new uint8[](count);

        // Insertion sort by points (fine for hackathon scale)
        address[] memory sorted = new address[](players.length);
        for (uint256 i = 0; i < players.length; i++) {
            sorted[i] = players[i];
        }
        for (uint256 i = 1; i < sorted.length; i++) {
            address key = sorted[i];
            uint256 j = i;
            while (j > 0 && playerStats[sorted[j - 1]].points < playerStats[key].points) {
                sorted[j] = sorted[j - 1];
                j--;
            }
            sorted[j] = key;
        }

        for (uint256 i = 0; i < count; i++) {
            addrs[i] = sorted[i];
            points[i] = playerStats[sorted[i]].points;
            wins[i] = playerStats[sorted[i]].wins;
            levels[i] = playerStats[sorted[i]].highestLevel;
        }
    }

    // ============ Admin ============

    function withdraw() external onlyOwner {
        payable(owner).transfer(address(this).balance);
    }

    // ============ Internal ============

    function _registerPlayer(address _player) internal {
        if (!isPlayer[_player]) {
            isPlayer[_player] = true;
            players.push(_player);
            emit PlayerRegistered(_player);
        }
    }
}
