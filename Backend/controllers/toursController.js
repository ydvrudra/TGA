const Package = require("../models/toursModel");



// create package -- Admin
const createPackage = async (req, res) => {
  try {
    const { category, imgtext, title, images, reviews, rating, outofrating, days, price, originalPrice, saveprice,location } = req.body;

    const card = await Package.create({ category,imgtext,title,images,reviews,rating,outofrating,days,price, originalPrice,saveprice,location });

    res.status(201).json({
      success: true,
      message: "Card created successfully",
      card,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create card",
      error: error.message,
    });
  }
};


// get package 
const getAllPackage = async (req, res) => {
  try {
    const packages = await Package.find(); // Retrieve all packages

    res.status(200).json({
      success: true,
      message: "Packages retrieved successfully",
      packages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrieve packages",
      error: error.message,
    });
  }
};


// Update package controller - Admin
const updatePackage = async (req, res) => {
  const { id } = req.params;
  const updatedData = req.body; 

  try {
    const package = await Package.findByIdAndUpdate(id, updatedData, {
      new: true, 
      runValidators: true, 
    });

    if (!package) {
      return res.status(404).json({ success: false, message: 'Package not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Package updated successfully',
      package: package,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update package', error: error.message });
  }
};


// Delete Package Controller - Admin
const deletePackage = async (req, res) => {
  try {
    const { id } = req.params;

    // Find and delete the package
    const deletedPackage = await Package.findByIdAndDelete(id);

    if (!deletedPackage) {
      return res.status(404).json({ success: false, message: "Package not found" });
    }

    res.status(200).json({
      success: true,
      message: "Package deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Package Detail Controller 
const getPackageDetails = async (req, res) => {
  try {
    const { id } = req.params;

    // Find the package by ID
    const packageDetails = await Package.findById(id);

    if (!packageDetails) {
      return res.status(404).json({ success: false, message: "Package not found" });
    }

    res.status(200).json({
      success: true,
      package: packageDetails,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// getAll Packages --  Admin
const getAdminPackages = async (req, res) => {
  try {
    const packages = await Package.find();

    res.status(200).json({
      success: true,
      totalPackages: packages.length,
      packages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { getAdminPackages };


module.exports = {createPackage,getAllPackage,updatePackage,deletePackage,getPackageDetails,getAdminPackages};