// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";

/// @title VendorRegistry — Vendor onboarding, approval & SLA scorecard
/// @notice Society-Configurable layer. RWA approves vendors, PMC can suspend.
contract VendorRegistry is AccessControl {

    bytes32 public constant RWA_ROLE = keccak256("RWA_ROLE");
    bytes32 public constant PMC_ROLE = keccak256("PMC_ROLE");

    enum ServiceType { Plumbing, Electrical, Elevator, FireSafety, Sanitation,
                       CCTV, WaterTanker, GeneralMaintenance }
    enum VendorStatus { Registered, Approved, Suspended }

    struct Vendor {
        address      addr;
        string       name;
        ServiceType  serviceType;
        VendorStatus status;
        uint256      totalJobs;
        uint256      onTimeJobs;
        uint256      registeredAt;
    }

    mapping(address => Vendor) private _vendors;
    address[] private _vendorList;

    event VendorRegistered(address indexed vendor, string name, ServiceType serviceType);
    event VendorApproved(address indexed vendor, address approvedBy);
    event SLAOutcomeRecorded(address indexed vendor, bool onTime, uint256 totalJobs, uint256 onTimeJobs);
    event VendorSuspended(address indexed vendor, address suspendedBy);
    event VendorReinstated(address indexed vendor, address reinstatedBy);

    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(RWA_ROLE, msg.sender);
        _grantRole(PMC_ROLE, msg.sender);
    }

    function registerVendor(
        address     vendorAddr,
        string calldata name,
        ServiceType serviceType
    ) external onlyRole(RWA_ROLE) {
        require(vendorAddr != address(0), "Zero addr");
        require(_vendors[vendorAddr].registeredAt == 0, "Already registered");

        _vendors[vendorAddr] = Vendor({
            addr: vendorAddr,
            name: name,
            serviceType: serviceType,
            status: VendorStatus.Registered,
            totalJobs: 0,
            onTimeJobs: 0,
            registeredAt: block.timestamp
        });
        _vendorList.push(vendorAddr);

        emit VendorRegistered(vendorAddr, name, serviceType);
    }

    function approveVendor(address vendorAddr) external onlyRole(RWA_ROLE) {
        Vendor storage v = _vendors[vendorAddr];
        require(v.registeredAt != 0, "Not registered");
        require(v.status == VendorStatus.Registered, "Not in Registered state");
        v.status = VendorStatus.Approved;
        emit VendorApproved(vendorAddr, msg.sender);
    }

    function recordSLAOutcome(address vendorAddr, bool onTime)
        external onlyRole(RWA_ROLE)
    {
        Vendor storage v = _vendors[vendorAddr];
        require(v.registeredAt != 0, "Not registered");

        v.totalJobs += 1;
        if (onTime) v.onTimeJobs += 1;

        emit SLAOutcomeRecorded(vendorAddr, onTime, v.totalJobs, v.onTimeJobs);
    }

    function suspendVendor(address vendorAddr) external onlyRole(PMC_ROLE) {
        Vendor storage v = _vendors[vendorAddr];
        require(v.registeredAt != 0, "Not registered");
        require(v.status != VendorStatus.Suspended, "Already suspended");
        v.status = VendorStatus.Suspended;
        emit VendorSuspended(vendorAddr, msg.sender);
    }

    function reinstateVendor(address vendorAddr) external onlyRole(PMC_ROLE) {
        Vendor storage v = _vendors[vendorAddr];
        require(v.registeredAt != 0, "Not registered");
        require(v.status == VendorStatus.Suspended, "Not suspended");
        v.status = VendorStatus.Approved;
        emit VendorReinstated(vendorAddr, msg.sender);
    }

    function getVendor(address vendorAddr)
        external view returns (Vendor memory)
    {
        require(_vendors[vendorAddr].registeredAt != 0, "Not registered");
        return _vendors[vendorAddr];
    }

    function getVendorCount() external view returns (uint256) {
        return _vendorList.length;
    }

    function getVendorAtIndex(uint256 index) external view returns (address) {
        require(index < _vendorList.length, "Out of bounds");
        return _vendorList[index];
    }

    function getSLAComplianceRate(address vendorAddr)
        external view returns (uint256 totalJobs, uint256 onTimeJobs)
    {
        Vendor storage v = _vendors[vendorAddr];
        return (v.totalJobs, v.onTimeJobs);
    }
}
