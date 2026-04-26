const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

module.exports = buildModule("DirectoryListingModule", (m) => {
  const directoryListing = m.contract("DirectoryListing");

  return { directoryListing };
});
