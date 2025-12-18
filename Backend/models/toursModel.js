const mongoose = require('mongoose');

const cardSchema = new mongoose.Schema({
  category: 
    {
     type: String 
    }, 
  imgtext:
   {
     type: String 
    },
  title:
   { 
    type: String
   },
  images:[
    {
        public_id:{
            type:String,
            required:true,
        },
        url:{
            type:String,
            required:true,
        },
    }
],
  reviews: 
  { 
    type: String
    }, // e.g., "1.6k"
  rating: 
  {
     type: Number
     }, // e.g., 4.5
  days: 
   { 
    type: String
 }, // e.g., "5 days & 4 nights"
  price: 
   { 
    type: Number 
    }, // Final price
  originalPrice: 
  { 
    type: Number
  }, // Original price
  saveprice:
   {
     type: String 
    }, // Amount saved
  location: 
  { 
    type: String
  }, // e.g., "Dubai"
});

module.exports = mongoose.model('Package', cardSchema);
