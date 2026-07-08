const Cart = require("../models/cartModel");
const FoodItem = require("../models/foodItem");
const Restaurant = require("../models/restaurant");

// ==========================
// ADD ITEM TO CART
// ==========================
async function addItemToCart(req, res) {
  console.log("\n========== ADD TO CART ==========");
  console.log("User:", req.user?._id);
  console.log("Request Body:", req.body);

  const userId = req.user._id;
  const { foodItemId, restaurantId, quantity } = req.body;

  try {
    console.log("Finding Food Item...");
    const foodItem = await FoodItem.findById(foodItemId);
    console.log("Food Item:", foodItem);

    if (!foodItem) {
      return res.status(404).json({
        message: "Food item not found",
      });
    }

    console.log("Finding Restaurant...");
    const restaurant = await Restaurant.findById(restaurantId);
    console.log("Restaurant:", restaurant);

    if (!restaurant) {
      return res.status(404).json({
        message: "Restaurant not found",
      });
    }

    console.log("Checking Existing Cart...");
    let cart = await Cart.findOne({ user: userId });

    console.log("Existing Cart:", cart);

    if (cart) {
      if (cart.restaurant.toString() !== restaurantId) {
        console.log("Different restaurant. Deleting old cart...");

        await Cart.deleteOne({ _id: cart._id });

        cart = new Cart({
          user: userId,
          restaurant: restaurantId,
          items: [
            {
              foodItem: foodItemId,
              quantity,
            },
          ],
        });
      } else {
        const itemIndex = cart.items.findIndex(
          (item) => item.foodItem.toString() === foodItemId
        );

        console.log("Item Index:", itemIndex);

        if (itemIndex > -1) {
          cart.items[itemIndex].quantity += quantity;
        } else {
          cart.items.push({
            foodItem: foodItemId,
            quantity,
          });
        }
      }
    } else {
      console.log("Creating New Cart...");

      cart = new Cart({
        user: userId,
        restaurant: restaurantId,
        items: [
          {
            foodItem: foodItemId,
            quantity,
          },
        ],
      });
    }

    console.log("Cart Before Save:");
    console.log(cart);

    await cart.save();

    console.log("✅ Cart Saved Successfully");

    const updatedCart = await Cart.findOne({ user: userId })
      .populate({
        path: "items.foodItem",
        select: "name price images",
      })
      .populate({
        path: "restaurant",
        select: "name",
      });

    console.log("Updated Cart:");
    console.log(updatedCart);

    res.status(200).json({
      message: "Cart updated",
      cart: updatedCart,
    });
  } catch (error) {
    console.log("========== ADD TO CART ERROR ==========");
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

// ==========================
// UPDATE CART ITEM QUANTITY
// ==========================
async function updateCartItemQuantity(req, res) {
  console.log("\n========== UPDATE CART ==========");
  console.log("Body:", req.body);

  const userId = req.user._id;
  const { foodItemId, quantity } = req.body;

  try {
    let cart = await Cart.findOne({ user: userId });

    console.log("Cart:", cart);

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.foodItem.toString() === foodItemId
    );

    console.log("Item Index:", itemIndex);

    if (itemIndex === -1) {
      return res.status(404).json({
        message: "Food item not found in cart",
      });
    }

    cart.items[itemIndex].quantity = quantity;

    await cart.save();

    console.log("✅ Cart Updated");

    const updatedCart = await Cart.findOne({ user: userId })
      .populate({
        path: "items.foodItem",
        select: "name price images",
      })
      .populate({
        path: "restaurant",
        select: "name",
      });

    res.status(200).json({
      message: "Cart item updated",
      cart: updatedCart,
    });
  } catch (error) {
    console.log("UPDATE CART ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

// ==========================
// DELETE CART ITEM
// ==========================
async function deleteCartItem(req, res) {
  console.log("\n========== DELETE CART ==========");
  console.log("Body:", req.body);

  const userId = req.user._id;
  const { foodItemId } = req.body;

  try {
    let cart = await Cart.findOne({ user: userId });

    console.log("Cart:", cart);

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.foodItem.toString() === foodItemId
    );

    if (itemIndex === -1) {
      return res.status(404).json({
        message: "Food item not found in cart",
      });
    }

    cart.items.splice(itemIndex, 1);

    if (cart.items.length === 0) {
      await Cart.deleteOne({ _id: cart._id });

      console.log("✅ Cart Deleted");

      return res.status(200).json({
        message: "Cart deleted",
        cart: null,
      });
    }

    await cart.save();

    console.log("✅ Item Removed");

    const updatedCart = await Cart.findOne({ user: userId })
      .populate({
        path: "items.foodItem",
        select: "name price images",
      })
      .populate({
        path: "restaurant",
        select: "name",
      });

    res.status(200).json({
      message: "Cart item deleted",
      cart: updatedCart,
    });
  } catch (error) {
    console.log("DELETE CART ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

// ==========================
// GET CART
// ==========================
async function getCartItem(req, res) {
  console.log("\n========== GET CART ==========");
  console.log("User:", req.user._id);

  const userId = req.user._id;

  try {
    const cart = await Cart.findOne({ user: userId })
      .populate({
        path: "items.foodItem",
        select: "name price images",
      })
      .populate({
        path: "restaurant",
        select: "name",
      });

    console.log("Cart Found:", cart);

    if (!cart) {
      return res.status(404).json({
        message: "No cart found",
      });
    }

    return res.status(200).json({
      status: "success",
      data: cart,
    });
  } catch (error) {
    console.log("GET CART ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

module.exports = {
  addItemToCart,
  updateCartItemQuantity,
  deleteCartItem,
  getCartItem,
};