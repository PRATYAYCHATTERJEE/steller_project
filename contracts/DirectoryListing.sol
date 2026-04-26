// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract DirectoryListing {
    struct Listing {
        uint256 id;
        address owner;
        string name;
        string category;
        string description;
        string contact;
        string website;
        string location;
        bool isVerified;
        bool isActive;
        uint256 totalRating;
        uint256 ratingCount;
        uint256 createdAt;
    }

    mapping(uint256 => Listing) public listings;
    uint256 public nextListingId;

    event ListingCreated(uint256 indexed id, address indexed owner, string name);
    event ListingUpdated(uint256 indexed id);
    event ListingVerified(uint256 indexed id);
    event ListingDeactivated(uint256 indexed id);
    event ListingRated(uint256 indexed id, uint8 rating);

    modifier onlyOwner(uint256 _id) {
        require(listings[_id].owner == msg.sender, "Not the owner");
        _;
    }

    modifier listingExists(uint256 _id) {
        require(_id < nextListingId, "Listing does not exist");
        _;
    }

    function createListing(
        string memory _name,
        string memory _category,
        string memory _description,
        string memory _contact,
        string memory _website,
        string memory _location
    ) public returns (uint256) {
        uint256 id = nextListingId++;
        
        listings[id] = Listing({
            id: id,
            owner: msg.sender,
            name: _name,
            category: _category,
            description: _description,
            contact: _contact,
            website: _website,
            location: _location,
            isVerified: false,
            isActive: true,
            totalRating: 0,
            ratingCount: 0,
            createdAt: block.timestamp
        });

        emit ListingCreated(id, msg.sender, _name);
        return id;
    }

    function updateListing(
        uint256 _id,
        string memory _name,
        string memory _category,
        string memory _description,
        string memory _contact,
        string memory _website,
        string memory _location
    ) public listingExists(_id) onlyOwner(_id) {
        Listing storage listing = listings[_id];
        listing.name = _name;
        listing.category = _category;
        listing.description = _description;
        listing.contact = _contact;
        listing.website = _website;
        listing.location = _location;

        emit ListingUpdated(_id);
    }

    function verifyListing(uint256 _id) public listingExists(_id) {
        listings[_id].isVerified = true;
        emit ListingVerified(_id);
    }

    function deactivateListing(uint256 _id) public listingExists(_id) onlyOwner(_id) {
        listings[_id].isActive = false;
        emit ListingDeactivated(_id);
    }

    function rateListing(uint256 _id, uint8 _rating) public listingExists(_id) {
        require(_rating >= 1 && _rating <= 5, "Rating must be between 1 and 5");
        require(listings[_id].isActive, "Listing is not active");

        listings[_id].totalRating += _rating;
        listings[_id].ratingCount++;

        emit ListingRated(_id, _rating);
    }

    function getListing(uint256 _id) public view listingExists(_id) returns (Listing memory) {
        return listings[_id];
    }

    function getAllListings() public view returns (Listing[] memory) {
        Listing[] memory allListings = new Listing[](nextListingId);
        for (uint256 i = 0; i < nextListingId; i++) {
            allListings[i] = listings[i];
        }
        return allListings;
    }
}
