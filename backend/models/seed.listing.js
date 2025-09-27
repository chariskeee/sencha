import mongoose from "./db.js";
import Listing from "./listing.js";
import User from "./user.js";
import Category from "./category.js";

async function seed() {

  // pick the first user & category for demo
  const user = await User.findOne();
  const category = await Category.findOne();

  if (!user || !category) {
    console.error("Please create at least one User and one Category first!");
    process.exit(1);
  }

  const listings = [
    {
      title: "Coding",
      description: "I can teach coding!",
      user: user._id,
      category: category._id,
    },
    // {
    //   title: "Gardening Lessons",
    //   description: "I can help with growing vegetables in exchange for guitar lessons.",
    //   user: user._id,
    //   category: category._id,
    // },
    // {
    //   title: "Cooking Swap",
    //   description: "Happy to teach Italian cooking, looking to learn painting.",
    //   user: user._id,
    //   category: category._id,
    // },
    // {
    //   title: "Yoga for Spanish",
    //   description: "Offering yoga sessions in exchange for Spanish conversation practice.",
    //   user: user._id,
    //   category: category._id,
    // }
  ];

  await Listing.insertMany(listings);
  console.log("Sample listings inserted!");
  process.exit(0);
}

seed();
