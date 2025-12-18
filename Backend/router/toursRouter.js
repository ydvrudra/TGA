const express = require("express");
const router = express.Router();
const {createPackage, getAllPackage, updatePackage, deletePackage, getPackageDetails, getAdminPackages} = require('../controllers/toursController');
const {isAuthenticatedUser,authrozeRoles} = require('../middleware/authCookie')


router.route('/packages').get(getAllPackage);
router.route('/admin/package/new').post(createPackage);
router.route('/admin/packages').get(isAuthenticatedUser,authrozeRoles("admin"),getAdminPackages);
router
.route('/admin/package/:id')
.put(isAuthenticatedUser,authrozeRoles("admin"),updatePackage)
.delete(isAuthenticatedUser,authrozeRoles("admin"),deletePackage)
router.route('/package/:id').get(getPackageDetails);




module.exports = router;