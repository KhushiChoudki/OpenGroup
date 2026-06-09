// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";

/// @title ComplianceTracker — Fire/lift/electrical compliance calendar
/// @notice Municipal/Regulatory layer. Tracks due dates and completion proof.
contract ComplianceTracker is AccessControl {

    bytes32 public constant RWA_ROLE = keccak256("RWA_ROLE");
    bytes32 public constant PMC_ROLE = keccak256("PMC_ROLE");

    enum ComplianceType { FireExtinguisher, LiftMaintenance, ElectricalAudit,
                          WaterTankCleaning, CCTVCheck, FireHoseTesting,
                          EmergencyLightBattery, ExitSignageInspection }
    enum ComplianceStatus { Pending, Completed, Overdue }

    struct ComplianceItem {
        uint256         id;
        string          societyId;
        ComplianceType  itemType;
        uint256         dueDate;
        uint256         completedAt;
        string          evidenceCID;
        address         vendorAddr;
        ComplianceStatus status;
    }

    uint256 private _nextId = 1;
    mapping(uint256 => ComplianceItem) private _items;
    mapping(string  => uint256[])      private _bySociety;

    event ComplianceRegistered(uint256 indexed id, string societyId,
        ComplianceType itemType, uint256 dueDate);
    event ComplianceCompleted(uint256 indexed id, string evidenceCID,
        address vendor, uint256 completedAt);
    event ComplianceOverdue(uint256 indexed id, string societyId,
        ComplianceType itemType);

    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(RWA_ROLE, msg.sender);
        _grantRole(PMC_ROLE, msg.sender);
    }

    function registerComplianceItem(
        string calldata societyId,
        ComplianceType  itemType,
        uint256         dueDate
    ) external onlyRole(RWA_ROLE) returns (uint256) {
        require(dueDate > block.timestamp, "Due date must be future");
        uint256 id = _nextId++;
        _items[id] = ComplianceItem({
            id: id,
            societyId: societyId,
            itemType: itemType,
            dueDate: dueDate,
            completedAt: 0,
            evidenceCID: "",
            vendorAddr: address(0),
            status: ComplianceStatus.Pending
        });
        _bySociety[societyId].push(id);

        emit ComplianceRegistered(id, societyId, itemType, dueDate);
        return id;
    }

    function markCompleted(
        uint256 complianceId,
        string calldata evidenceCID,
        address vendorAddr
    ) external onlyRole(RWA_ROLE) {
        ComplianceItem storage item = _items[complianceId];
        require(item.dueDate != 0, "Not found");
        require(item.status != ComplianceStatus.Completed, "Already completed");

        item.completedAt = block.timestamp;
        item.evidenceCID = evidenceCID;
        item.vendorAddr  = vendorAddr;
        item.status      = ComplianceStatus.Completed;

        emit ComplianceCompleted(complianceId, evidenceCID,
            vendorAddr, block.timestamp);
    }

    function flagOverdue(uint256 complianceId) external onlyRole(PMC_ROLE) {
        ComplianceItem storage item = _items[complianceId];
        require(item.dueDate != 0, "Not found");
        require(block.timestamp > item.dueDate, "Not yet overdue");
        require(item.status == ComplianceStatus.Pending, "Not pending");
        item.status = ComplianceStatus.Overdue;
        emit ComplianceOverdue(complianceId, item.societyId, item.itemType);
    }

    function isOverdue(uint256 complianceId) external view returns (bool) {
        ComplianceItem storage item = _items[complianceId];
        if (item.status == ComplianceStatus.Completed) return false;
        return block.timestamp > item.dueDate;
    }

    function getComplianceItem(uint256 complianceId)
        external view returns (ComplianceItem memory)
    {
        require(_items[complianceId].dueDate != 0, "Not found");
        return _items[complianceId];
    }

    function getComplianceBySociety(string calldata societyId)
        external view returns (uint256[] memory)
    {
        return _bySociety[societyId];
    }

    function getComplianceCount() external view returns (uint256) {
        return _nextId - 1;
    }
}
