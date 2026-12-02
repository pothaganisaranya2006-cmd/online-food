
import React, { useMemo, useState } from "react";
import "./style.css";

const initialOrders = [
  { id: "ORD12345", customer: "Aaradhya", phone: "9876543210", item: "Veg Burger + Fries", price: 199, status: "Pending", deliveryBoy: "" },
  { id: "ORD12346", customer: "Sai Priya", phone: "9123456789", item: "Chicken Biryani", price: 249, status: "Pending", deliveryBoy: "" },
  { id: "ORD12347", customer: "Tejaswini", phone: "9988776655", item: "Chocolate Cake", price: 149, status: "Pending", deliveryBoy: "" },
  { id: "ORD12348", customer: "Rohit", phone: "9345678123", item: "Mango Juice", price: 89, status: "Confirmed", deliveryBoy: "" }
];

const deliveryBoys = [
  { id: 1, name: "Ramesh Kumar", phone: "9876501234", password: "ramesh123", rating: 4.8 },
  { id: 2, name: "Suresh", phone: "9876505678", password: "suresh123", rating: 4.7 },
  { id: 3, name: "Vikram", phone: "9876509876", password: "vikram123", rating: 4.6 }
];

const restaurants = [
  "Foodie Restaurant",
  "Spice Hub",
  "Biryani House",
  "Fresh Meals",
  "Andhra Kitchen"
];

const foodLists = {
  Veg: [
    "Paneer Butter Masala", "Paneer Tikka", "Veg Fried Rice",
    "Veg Noodles", "Gobi Manchurian", "Veg Manchurian",
    "Masala Dosa", "Mysore Dosa", "Idli Sambar", "Chole Bhature"
  ],
  "Non-Veg": [
    "Chicken Wings", "Chicken 65", "Chicken Lollipop",
    "Chicken Tikka", "Tandoori Chicken", "Chicken Fry",
    "Fish Fry", "Fish Curry", "Prawn Fry", "Chilli Chicken"
  ],
  Cakes: [
    "Chocolate Cake", "Black Forest Cake", "White Forest Cake",
    "Red Velvet Cake", "Vanilla Cake", "Butterscotch Cake",
    "Pineapple Cake", "Strawberry Cake", "Mango Cake", "Oreo Cake"
  ],
  Juices: [
    "Mango Juice", "Orange Juice", "Apple Juice",
    "Pineapple Juice", "Watermelon Juice", "Mosambi Juice",
    "Grape Juice", "Pomegranate Juice", "Lemon Juice", "Carrot Juice"
  ],
  Drinks: [
    "Cold Coffee", "Hot Coffee", "Cappuccino",
    "Chocolate Milkshake", "Vanilla Milkshake", "Oreo Milkshake",
    "Strawberry Milkshake", "Mango Milkshake", "KitKat Shake", "Chocolate Frappe"
  ],
  Burgers: [
    "Veg Burger", "Chicken Burger", "Cheese Burger",
    "Double Cheese Burger", "Paneer Burger", "Aloo Tikki Burger",
    "Maharaja Burger", "Peri Peri Burger", "Crispy Chicken Burger",
    "Spicy Chicken Burger"
  ],
  Pizzas: [
    "Margherita Pizza", "Farmhouse Pizza", "Paneer Pizza",
    "Cheese Burst Pizza", "Veggie Delight Pizza", "Corn Pizza",
    "Capsicum Pizza", "Mushroom Pizza", "Onion Pizza", "Tomato Pizza"
  ],
  Biryani: [
    "Veg Biryani", "Chicken Biryani", "Hyderabadi Biryani",
    "Mutton Biryani", "Egg Biryani", "Paneer Biryani",
    "Dum Biryani", "Kaju Biryani", "Mushroom Biryani", "Fish Biryani"
  ]
};

const categoryPrices = {
  Veg: 99,
  "Non-Veg": 149,
  Cakes: 149,
  Juices: 69,
  Drinks: 79,
  Burgers: 99,
  Pizzas: 179,
  Biryani: 179
};

const categories = [
  "All", "Veg", "Non-Veg", "Cakes", "Juices",
  "Drinks", "Burgers", "Pizzas", "Biryani"
];

const readStore = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const getImage = (name, category) => {
  return `/images/images/${category.toUpperCase()}/${name
    .toLowerCase()
    .trim()
    .replaceAll(" ", "-")}.jpg`;
};

const starterFoods = Object.entries(foodLists).flatMap(
  ([category, items]) =>
    items.map((name, index) => ({
      id: `${category}-${index}`,
      name,
      category,
      price: categoryPrices[category] + (index % 5) * 20,
      rating: Number((4.2 + (index % 8) * 0.1).toFixed(1)),
      image: getImage(name, category)
    }))
);

export default function App() {
  const [page, setPage] = useState("welcome");
  const [adminTab, setAdminTab] = useState("Dashboard");

  const [users, setUsers] = useState(() => readStore("foodieUsers", []));
  const [orders, setOrders] = useState(() => readStore("foodieOrders", initialOrders));
  const [foods, setFoods] = useState(() => {
    const saved = readStore("foodieFoods", starterFoods);
    return Array.isArray(saved) && saved.length ? saved : starterFoods;
  });

  const [currentUser, setCurrentUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const [signup, setSignup] = useState({
    name: "", email: "", phone: "", password: ""
  });

  const [loginPhone, setLoginPhone] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [adminLogin, setAdminLogin] = useState({
    username: "", password: ""
  });

  const [boyLogin, setBoyLogin] = useState("");
  const [boyPassword, setBoyPassword] = useState("");

  const [selectedFood, setSelectedFood] = useState(null);
  const [detailQty, setDetailQty] = useState(1);
  const [cookingRequest, setCookingRequest] = useState("");

  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [selectedRestaurant, setSelectedRestaurant] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [upiApp, setUpiApp] = useState("");

  const [selectedOrder, setSelectedOrder] = useState("");
  const [selectedBoy, setSelectedBoy] = useState("");

  const [foodForm, setFoodForm] = useState({
    name: "", category: "Veg", price: "", image: ""
  });
  const [editingFood, setEditingFood] = useState(null);

  const saveUsers = next => {
    setUsers(next);
    localStorage.setItem("foodieUsers", JSON.stringify(next));
  };

  const saveOrders = next => {
    setOrders(next);
    localStorage.setItem("foodieOrders", JSON.stringify(next));
  };

  const saveFoods = next => {
    setFoods(next);
    localStorage.setItem("foodieFoods", JSON.stringify(next));
  };

  const visibleFoods = useMemo(() => {
    return foods.filter(food =>
      (category === "All" || food.category === category) &&
      food.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [foods, category, search]);

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty, 0
  );

  const deliveryCharge = cart.length ? 30 : 0;
  const grandTotal = cartTotal + deliveryCharge;

  const currentOrder = orders.find(order => order.id === selectedOrder);

  const totalOrders = orders.length;
  const delivered = orders.filter(o => o.status === "Delivered").length;
  const pending = orders.filter(o =>
    ["Pending", "Confirmed", "Assigned", "Picked Up", "Out for Delivery"].includes(o.status)
  ).length;
  const revenue = orders
    .filter(o => o.status === "Delivered")
    .reduce((sum, o) => sum + Number(o.price || 0), 0);

  const addToCart = (food, quantity = 1, request = "") => {
    setCart(old => {
      const found = old.find(item => item.id === food.id);

      if (found) {
        return old.map(item =>
          item.id === food.id
            ? {
                ...item,
                qty: item.qty + quantity,
                request: request || item.request
              }
            : item
        );
      }

      return [...old, { ...food, qty: quantity, request }];
    });

    setMessage(`${food.name} added to cart!`);
  };

  const changeQty = (id, delta) => {
    setCart(old =>
      old.map(item =>
        item.id === id
          ? { ...item, qty: item.qty + delta }
          : item
      ).filter(item => item.qty > 0)
    );
  };


const createAccount = (e) => {
  e.preventDefault();

  const newUser = {
    name: signup.name.trim(),
    email: signup.email.trim().toLowerCase(),
    phone: signup.phone.trim(),
    password: signup.password
  };

  if (!newUser.name || !newUser.email ||
      !newUser.phone || !newUser.password.trim()) {
    setMessage("Please fill all signup fields.");
    return;
  }

  if (!/^\d{10}$/.test(newUser.phone)) {
    setMessage("Enter a valid 10-digit phone number.");
    return;
  }

  try {
    const savedUsers = JSON.parse(
      localStorage.getItem("foodieUsers") || "[]"
    );

    const exists = savedUsers.some(user =>
      String(user.phone).trim() === newUser.phone ||
      String(user.email).trim().toLowerCase() === newUser.email
    );

    if (exists) {
      setMessage("Phone number or email already registered.");
      return;
    }

    const updatedUsers = [...savedUsers, newUser];

    localStorage.setItem(
      "foodieUsers",
      JSON.stringify(updatedUsers)
    );

    // Verify saved account
    const verifyUsers = JSON.parse(
      localStorage.getItem("foodieUsers") || "[]"
    );

    const saved = verifyUsers.find(user =>
      String(user.phone).trim() === newUser.phone
    );

    if (!saved) {
      setMessage("Account saving failed. Please try again.");
      return;
    }

    setUsers(verifyUsers);
    setLoginPhone(newUser.phone);
    setLoginPassword("");

    setSignup({
      name: "",
      email: "",
      phone: "",
      password: ""
    });

    setPage("login");
    setMessage("Account created successfully! Please login.");

  } catch (error) {
    console.error(error);
    setMessage("Unable to save account. Please try again.");
  }
};


  // CUSTOMER LOGIN
  const customerLogin = () => {
    const phone = String(loginPhone).trim();
    const password = String(loginPassword);

    if (!/^\d{10}$/.test(phone)) {
      setMessage("Enter a valid 10-digit phone number.");
      return;
    }

    if (!password.trim()) {
      setMessage("Please enter your password.");
      return;
    }

    try {
      // Get latest registered accounts
      const savedUsers = readStore("foodieUsers", []);

      // Match phone number and password
      const user = savedUsers.find(u =>
        String(u.phone).trim() === phone &&
        String(u.password) === password
      );

      if (!user) {
        setMessage("Invalid phone number or password.");
        return;
      }

      setUsers(savedUsers);
      setCurrentUser(user);
      setLoginPhone(phone);
      setLoginPassword("");
      setMessage("");
      setPage("home");

    } catch (error) {
      console.error("Login error:", error);
      setMessage("Unable to login. Please try again.");
    }
  };

  const placeOrder = () => {
    if (!currentUser) {
      setPage("login");
      return;
    }

    if (!cart.length) {
      setMessage("Your cart is empty.");
      return;
    }

    if (!deliveryAddress.trim()) {
      setMessage("Enter your delivery address.");
      return;
    }

    if (!selectedRestaurant) {
      setMessage("Please select a restaurant.");
      return;
    }

    if (paymentMethod === "UPI" && !upiApp) {
      setMessage("Select a UPI application.");
      return;
    }

    const newOrder = {
      id: `ORD${Date.now().toString().slice(-7)}`,
      customer: currentUser.name,
      phone: currentUser.phone,
      restaurant: selectedRestaurant,
      address: deliveryAddress,
      item: cart.map(x => `${x.name} x${x.qty}`).join(", "),
      cookingRequest: cart
        .filter(x => x.request)
        .map(x => `${x.name}: ${x.request}`)
        .join(" | "),
      price: grandTotal,
      payment: paymentMethod === "UPI" ? `UPI - ${upiApp}` : "Cash on Delivery",
      status: "Pending",
      deliveryBoy: "",
      createdAt: new Date().toLocaleString()
    };

    saveOrders([newOrder, ...orders]);
    setCart([]);
    setDeliveryAddress("");
    setSelectedRestaurant("");
    setPaymentMethod("COD");
    setUpiApp("");
    setPage("myorders");
    setMessage(`Order ${newOrder.id} placed successfully!`);
  };

  const confirmOrder = id => {
    saveOrders(orders.map(o =>
      o.id === id ? { ...o, status: "Confirmed" } : o
    ));
    setSelectedOrder(id);
    setMessage("Order confirmed successfully!");
  };

  const assignDeliveryBoy = () => {
    if (!selectedOrder || !selectedBoy) {
      setMessage("Select an order and delivery partner.");
      return;
    }

    const order = orders.find(o => o.id === selectedOrder);
    const boy = deliveryBoys.find(b => b.id === Number(selectedBoy));

    if (!order || order.status !== "Confirmed") {
      setMessage("Confirm the order before assigning delivery.");
      return;
    }

    saveOrders(orders.map(o =>
      o.id === selectedOrder
        ? { ...o, status: "Assigned", deliveryBoy: boy.name }
        : o
    ));

    setSelectedBoy("");
    setMessage(`Assigned to ${boy.name}!`);
  };

  const updateDeliveryStatus = order => {
    const statusMap = {
      Assigned: "Picked Up",
      "Picked Up": "Out for Delivery",
      "Out for Delivery": "Delivered"
    };

    const nextStatus = statusMap[order.status];

    if (nextStatus) {
      saveOrders(orders.map(o =>
        o.id === order.id ? { ...o, status: nextStatus } : o
      ));
      setMessage(`Order updated: ${nextStatus}`);
    }
  };

  const saveFood = e => {
    e.preventDefault();

    if (!foodForm.name.trim() ||
        !foodForm.price ||
        Number(foodForm.price) <= 0) {
      setMessage("Enter food name and valid price.");
      return;
    }

    if (editingFood) {
      saveFoods(foods.map(f =>
        f.id === editingFood
          ? {
              ...f,
              ...foodForm,
              price: Number(foodForm.price),
              image: foodForm.image || f.image
            }
          : f
      ));
      setMessage("Food item updated.");
    } else {
      saveFoods([...foods, {
        ...foodForm,
        id: Date.now(),
        price: Number(foodForm.price),
        rating: 4.5,
        image: foodForm.image || ""
      }]);
      setMessage("Food item added.");
    }

    setFoodForm({ name: "", category: "Veg", price: "", image: "" });
    setEditingFood(null);
  };

  const editFood = food => {
    setEditingFood(food.id);
    setFoodForm({
      name: food.name,
      category: food.category,
      price: food.price,
      image: food.image || ""
    });
  };

  const deleteFood = id => {
    if (window.confirm("Delete this food item?")) {
      saveFoods(foods.filter(f => f.id !== id));
      setMessage("Food item deleted.");
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setPage("welcome");
    setMessage("Logged out successfully.");
  };

  const statusClass = status =>
    status.toLowerCase().replaceAll(" ", "-");

  const goTo = next => {
    setMessage("");
    setPage(next);
  };

  // WELCOME
  if (page === "welcome") return (
    <div className="welcome-screen">
      <div className="welcome-card">
        <div className="brand-mark">🍔</div>
        <h1>Foodie</h1>
        <p className="tagline">Eat Fresh. Live Happy.</p>
        <h2>Delicious food, delivered to your door.</h2>
        <p>Choose your account</p>

        <button className="primary-btn full" onClick={() => goTo("signup")}>
          Customer
        </button>
        <button className="outline-btn full" onClick={() => goTo("adminlogin")}>
          Admin
        </button>
        <button className="outline-btn full" onClick={() => goTo("boylogin")}>
          Delivery
        </button>

        {message && <p className="feedback">{message}</p>}
      </div>
    </div>
  );

  // SIGNUP
  if (page === "signup") return (
    <div className="auth-screen">
      <form className="auth-card" onSubmit={createAccount}>
        <button type="button" className="back-link" onClick={() => goTo("welcome")}>
          ← Back
        </button>
        <div className="brand-mark">🍔</div>
        <h1>Create your account</h1>
        <p>Sign up to order from Foodie</p>

        <label>Full name
          <input value={signup.name}
            onChange={e => setSignup({ ...signup, name: e.target.value })}
            placeholder="Enter your name" />
        </label>

        <label>Email address
          <input type="email" value={signup.email}
            onChange={e => setSignup({ ...signup, email: e.target.value })}
            placeholder="Enter your email" />
        </label>

        <label>Phone number
          <input value={signup.phone} maxLength="10"
            onChange={e => setSignup({
              ...signup, phone: e.target.value.replace(/\D/g, "")
            })}
            placeholder="10-digit phone number" />
        </label>

        <label>Password
          <input type="password" value={signup.password}
            onChange={e => setSignup({ ...signup, password: e.target.value })}
            placeholder="Create password" />
        </label>

        <button className="primary-btn full" type="submit">Sign Up</button>

        <p className="auth-switch">
          Already have an account?
          <button type="button" onClick={() => goTo("login")}>Login</button>
        </p>
        {message && <p className="feedback">{message}</p>}
      </form>
    </div>
  );

  // CUSTOMER LOGIN
  if (page === "login") return (
    <div className="auth-screen">
      <div className="auth-card">
        <button className="back-link" onClick={() => goTo("welcome")}>← Back</button>
        <div className="brand-mark">🍔</div>
        <h1>Welcome back</h1>
        <p>Login to your Foodie account</p>

        <label>Phone number
          <input value={loginPhone} maxLength="10"
            onChange={e => setLoginPhone(e.target.value.replace(/\D/g, ""))}
            placeholder="Enter registered phone number" />
        </label>

        <label>Password
          <input type="password" value={loginPassword}
            onChange={e => setLoginPassword(e.target.value)}
            placeholder="Enter your password" />
        </label>

        <button className="primary-btn full" onClick={customerLogin}>Login</button>

        <p className="auth-switch">
          New to Foodie?
          <button onClick={() => goTo("signup")}>Create account</button>
        </p>
        {message && <p className="feedback">{message}</p>}
      </div>
    </div>
  );

  // ADMIN LOGIN
  if (page === "adminlogin") return (
    <div className="auth-screen">
      <form className="auth-card" onSubmit={e => {
        e.preventDefault();
        if (adminLogin.username === "admin" &&
            adminLogin.password === "admin123") {
          goTo("admin");
          setAdminTab("Dashboard");
        } else {
          setMessage("Invalid admin username or password.");
        }
      }}>
        <button type="button" className="back-link" onClick={() => goTo("welcome")}>
          ← Back
        </button>
        <div className="brand-mark">🛡️</div>
        <h1>Admin Login</h1>
        <p>Manage food, orders and delivery</p>

        <label>Username
          <input value={adminLogin.username}
            onChange={e => setAdminLogin({ ...adminLogin, username: e.target.value })}
            placeholder="admin" />
        </label>
        <label>Password
          <input type="password" value={adminLogin.password}
            onChange={e => setAdminLogin({ ...adminLogin, password: e.target.value })}
            placeholder="Password" />
        </label>
        <button className="primary-btn full">Login as Admin</button>
        <p className="demo-hint">Demo: admin / admin123</p>
        {message && <p className="feedback">{message}</p>}
      </form>
    </div>
  );

  // DELIVERY LOGIN
  if (page === "boylogin") return (
    <div className="auth-screen">
      <form className="auth-card" onSubmit={e => {
        e.preventDefault();
        const boy = deliveryBoys.find(
          b => b.name === boyLogin && b.password === boyPassword
        );

        if (!boy) {
          setMessage("Invalid delivery partner name or password.");
          return;
        }

        setCurrentUser({ ...boy, role: "delivery" });
        setMessage("");
        setBoyPassword("");
        goTo("delivery");
      }}>
        <button type="button" className="back-link" onClick={() => goTo("welcome")}>
          ← Back
        </button>
        <div className="brand-mark">🛵</div>
        <h1>Delivery Login</h1>

        <label>Delivery Partner Name
          <select value={boyLogin} onChange={e => setBoyLogin(e.target.value)}>
            <option value="">Select your name</option>
            {deliveryBoys.map(b =>
              <option key={b.id} value={b.name}>{b.name}</option>
            )}
          </select>
        </label>

        <label>Password
          <input type="password" value={boyPassword}
            onChange={e => setBoyPassword(e.target.value)}
            placeholder="Enter password" />
        </label>

        <button className="primary-btn full">Login</button>
        <p className="demo-hint">
          Demo: Ramesh Kumar / ramesh123
          <br />Suresh / suresh123
          <br />Vikram / vikram123
        </p>
        {message && <p className="feedback">{message}</p>}
      </form>
    </div>
  );

  // CUSTOMER HEADER
  const customerHeader = (
    <header className="customer-header">
      <button className="wordmark" onClick={() => goTo("home")}>🍔 Foodie</button>
      <nav>
        <button onClick={() => goTo("home")}>Menu</button>
        <button onClick={() => goTo("cart")}>Cart ({cart.reduce((s, x) => s + x.qty, 0)})</button>
        <button onClick={() => goTo("myorders")}>My Orders</button>
        <button onClick={logout}>Logout</button>
      </nav>
    </header>
  );

  // CUSTOMER HOME
  if (page === "home") return (
    <div className="customer-app">
      {customerHeader}
      <main className="customer-content">
        <section className="hero-banner">
          <div>
            <h1>Hello, {currentUser?.name || "Food Lover"}! 👋</h1>
            <h2>Delicious food is waiting for you.</h2>
            <p>Order your favourite meals from Foodie.</p>
          </div>
          <div className="hero-emoji">🍕 🍔 🍰</div>
        </section>

        <div className="menu-heading">
          <div>
            <h2>Explore Our Menu</h2>
            <p>Choose your favourite food category</p>
          </div>
          <input className="search-input" value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search food..." />
        </div>

        <div className="category-list">
          {categories.map(cat => (
            <button key={cat}
              className={category === cat ? "category-btn active" : "category-btn"}
              onClick={() => setCategory(cat)}>
              {cat}
            </button>
          ))}
        </div>

        <h2 className="section-title">
          {category === "All" ? "Popular Food Items" : category}
        </h2>

        <div className="food-grid">
          {visibleFoods.map(food => (
            <article className="food-card" key={food.id}>
              <img
                src={food.image}
                alt={food.name}
                onError={e => {
                  e.currentTarget.src =
                    "https://placehold.co/500x350?text=Food+Image";
                }}
              />
              <div className="food-card-body">
                <span className="food-category">{food.category}</span>
                <h3>{food.name}</h3>
                <p>⭐ {food.rating || "4.5"} / 5</p>
                <h3>₹{food.price}</h3>
                <div className="food-actions">
                  <button className="outline-btn"
                    onClick={() => {
                      setSelectedFood(food);
                      setDetailQty(1);
                      setCookingRequest("");
                      goTo("details");
                    }}>
                    View Details
                  </button>
                  <button className="primary-btn"
                    onClick={() => addToCart(food)}>
                    Add Cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {visibleFoods.length === 0 &&
          <p className="empty-message">No food items found.</p>}
      </main>
      {message && <p className="feedback floating-message">{message}</p>}
    </div>
  );

  // FOOD DETAILS
  if (page === "details" && selectedFood) return (
    <div className="customer-app">
      {customerHeader}
      <main className="details-container">
        <button className="back-link" onClick={() => goTo("home")}>
          ← Back to Menu
        </button>

        <div className="details-card">
          <img
            src={selectedFood.image}
            alt={selectedFood.name}
            onError={e => {
              e.currentTarget.src =
                "https://placehold.co/600x450?text=Food+Image";
            }}
          />
          <div className="details-info">
            <span className="food-category">{selectedFood.category}</span>
            <h1>{selectedFood.name}</h1>
            <p>⭐ {selectedFood.rating || "4.5"} / 5</p>
            <h2>₹{selectedFood.price}</h2>
            <p>Freshly prepared with quality ingredients.</p>

            <label>Quantity</label>
            <div className="quantity-control">
              <button onClick={() => setDetailQty(q => Math.max(1, q - 1))}>−</button>
              <strong>{detailQty}</strong>
              <button onClick={() => setDetailQty(q => q + 1)}>+</button>
            </div>

            <label>Cooking Instructions</label>
            <textarea value={cookingRequest}
              onChange={e => setCookingRequest(e.target.value)}
              placeholder="Example: Less spicy, no onions..." />

            <h3>Total: ₹{selectedFood.price * detailQty}</h3>
            <button className="primary-btn full"
              onClick={() => {
                addToCart(selectedFood, detailQty, cookingRequest);
                goTo("cart");
              }}>
              Add to Cart
            </button>
          </div>
        </div>
      </main>
      {message && <p className="feedback floating-message">{message}</p>}
    </div>
  );

  // CART AND CHECKOUT
  if (page === "cart") return (
    <div className="customer-app">
      {customerHeader}
      <main className="customer-content">
        <h1>My Cart 🛒</h1>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <h2>Your cart is empty!</h2>
            <p>Add some delicious food to continue.</p>
            <button className="primary-btn" onClick={() => goTo("home")}>
              Explore Menu
            </button>
          </div>
        ) : (
          <div className="checkout-layout">
            <section className="cart-items">
              {cart.map(item => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name}
                    onError={e => {
                      e.currentTarget.src =
                        "https://placehold.co/150x120?text=Food";
                    }} />
                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p>₹{item.price} each</p>
                    {item.request && <p>Note: {item.request}</p>}
                    <div className="quantity-control">
                      <button onClick={() => changeQty(item.id, -1)}>−</button>
                      <strong>{item.qty}</strong>
                      <button onClick={() => changeQty(item.id, 1)}>+</button>
                    </div>
                  </div>
                  <strong>₹{item.price * item.qty}</strong>
                </div>
              ))}
            </section>

            <section className="checkout-card">
              <h2>Order Summary</h2>

              <label>Select Restaurant
                <select value={selectedRestaurant}
                  onChange={e => setSelectedRestaurant(e.target.value)}>
                  <option value="">Choose restaurant</option>
                  {restaurants.map(r =>
                    <option key={r} value={r}>{r}</option>
                  )}
                </select>
              </label>

              <label>Delivery Address
                <textarea value={deliveryAddress}
                  onChange={e => setDeliveryAddress(e.target.value)}
                  placeholder="Enter complete delivery address" />
              </label>

              <div className="price-row">
                <span>Food Total</span><strong>₹{cartTotal}</strong>
              </div>
              <div className="price-row">
                <span>Delivery Charge</span><strong>₹30</strong>
              </div>
              <div className="price-row grand-total">
                <span>Grand Total</span><strong>₹{grandTotal}</strong>
              </div>

              <h3>Payment Method</h3>
              <label className="payment-option">
                <input type="radio" checked={paymentMethod === "COD"}
                  onChange={() => setPaymentMethod("COD")} />
                Cash on Delivery
              </label>
              <label className="payment-option">
                <input type="radio" checked={paymentMethod === "UPI"}
                  onChange={() => setPaymentMethod("UPI")} />
                UPI Payment
              </label>

              {paymentMethod === "UPI" && (
                <div className="upi-options">
                  <p>Select UPI application</p>
                  {["PhonePe", "Google Pay", "Paytm"].map(app => (
                    <label className="payment-option" key={app}>
                      <input type="radio" checked={upiApp === app}
                        onChange={() => setUpiApp(app)} />
                      {app}
                    </label>
                  ))}
                  <p className="demo-hint">
                    Demo payment only. No real money will be transferred.
                  </p>
                </div>
              )}

              <button className="primary-btn full" onClick={placeOrder}>
                Place Order · ₹{grandTotal}
              </button>
              {message && <p className="feedback">{message}</p>}
            </section>
          </div>
        )}
      </main>
    </div>
  );

  // CUSTOMER ORDERS
  if (page === "myorders") {
    const myOrders = orders.filter(o => o.phone === currentUser?.phone);

    return (
      <div className="customer-app">
        {customerHeader}
        <main className="customer-content">
          <h1>My Orders 📦</h1>
          {myOrders.length === 0 ? (
            <div className="empty-cart">
              <h2>No orders yet.</h2>
              <button className="primary-btn" onClick={() => goTo("home")}>
                Order Now
              </button>
            </div>
          ) : (
            <div className="orders-list">
              {myOrders.map(order => (
                <article className="order-card" key={order.id}>
                  <div className="order-top">
                    <h3>{order.id}</h3>
                    <span className={`status ${statusClass(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                  <p><strong>Restaurant:</strong> {order.restaurant || "Foodie Restaurant"}</p>
                  <p><strong>Items:</strong> {order.item}</p>
                  <p><strong>Address:</strong> {order.address || "Not available"}</p>
                  <p><strong>Delivery Partner:</strong> {order.deliveryBoy || "Not assigned yet"}</p>
                  <p><strong>Payment:</strong> {order.payment || "Not specified"}</p>
                  <h3>Total: ₹{order.price}</h3>
                  <p><strong>Order Date:</strong> {order.createdAt || "Previous order"}</p>
                </article>
              ))}
            </div>
          )}
        </main>
        {message && <p className="feedback floating-message">{message}</p>}
      </div>
    );
  }

  // ADMIN DASHBOARD
  if (page === "admin") return (
    <div className="admin-app">
      <aside className="admin-sidebar">
        <h2>🍔 Foodie Admin</h2>
        {["Dashboard", "Orders", "Manage Food", "Delivery", "Customers"].map(tab => (
          <button key={tab}
            className={adminTab === tab ? "admin-nav active" : "admin-nav"}
            onClick={() => {
              setAdminTab(tab);
              setMessage("");
            }}>
            {tab}
          </button>
        ))}
        <button className="admin-nav logout-btn" onClick={logout}>
          Logout
        </button>
      </aside>

      <main className="admin-main">
        <div className="admin-topbar">
          <h1>{adminTab}</h1>
          <span>Administrator</span>
        </div>

        {message && <p className="feedback">{message}</p>}

        {adminTab === "Dashboard" && (
          <>
            <div className="stats-grid">
              <div className="stat-card"><h3>Total Orders</h3><h1>{totalOrders}</h1></div>
              <div className="stat-card"><h3>Pending Orders</h3><h1>{pending}</h1></div>
              <div className="stat-card"><h3>Delivered</h3><h1>{delivered}</h1></div>
              <div className="stat-card"><h3>Revenue</h3><h1>₹{revenue}</h1></div>
            </div>
            <h2>Recent Orders</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th><th>Customer</th>
                    <th>Item</th><th>Amount</th><th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.slice(0, 5).map(o => (
                    <tr key={o.id}>
                      <td>{o.id}</td><td>{o.customer}</td>
                      <td>{o.item}</td><td>₹{o.price}</td><td>{o.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {adminTab === "Orders" && (
          <>
            <h2>Manage Customer Orders</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th><th>Customer</th><th>Phone</th>
                    <th>Items</th><th>Amount</th><th>Status</th><th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.id}>
                      <td>{o.id}</td><td>{o.customer}</td><td>{o.phone}</td>
                      <td>{o.item}</td><td>₹{o.price}</td><td>{o.status}</td>
                      <td>
                        {o.status === "Pending" ? (
                          <button className="primary-btn"
                            onClick={() => confirmOrder(o.id)}>Confirm</button>
                        ) : (
                          <span>Updated</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {adminTab === "Manage Food" && (
          <>
            <h2>{editingFood ? "Edit Food Item" : "Add New Food Item"}</h2>
            <form className="food-form" onSubmit={saveFood}>
              <label>Food Name
                <input value={foodForm.name}
                  onChange={e => setFoodForm({ ...foodForm, name: e.target.value })}
                  placeholder="Food name" />
              </label>
              <label>Category
                <select value={foodForm.category}
                  onChange={e => setFoodForm({ ...foodForm, category: e.target.value })}>
                  {categories.filter(c => c !== "All").map(c =>
                    <option key={c} value={c}>{c}</option>
                  )}
                </select>
              </label>
              <label>Price
                <input type="number" min="1" value={foodForm.price}
                  onChange={e => setFoodForm({ ...foodForm, price: e.target.value })}
                  placeholder="Price in rupees" />
              </label>
              <label>Image URL (optional)
                <input value={foodForm.image}
                  onChange={e => setFoodForm({ ...foodForm, image: e.target.value })}
                  placeholder="Image URL or local image path" />
              </label>
              <button className="primary-btn">
                {editingFood ? "Update Food" : "Add Food"}
              </button>
              {editingFood && (
                <button type="button" className="outline-btn"
                  onClick={() => {
                    setEditingFood(null);
                    setFoodForm({ name: "", category: "Veg", price: "", image: "" });
                  }}>
                  Cancel Edit
                </button>
              )}
            </form>

            <h2>Food Items ({foods.length})</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>Name</th><th>Category</th><th>Price</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {foods.map(f => (
                    <tr key={f.id}>
                      <td>{f.name}</td><td>{f.category}</td><td>₹{f.price}</td>
                      <td>
                        <button className="outline-btn" onClick={() => editFood(f)}>Edit</button>
                        <button className="danger-btn" onClick={() => deleteFood(f.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {adminTab === "Delivery" && (
          <>
            <h2>Assign Delivery Partner</h2>
            <div className="assignment-card">
              <label>Select Confirmed Order
                <select value={selectedOrder}
                  onChange={e => setSelectedOrder(e.target.value)}>
                  <option value="">Select order</option>
                  {orders.filter(o => o.status === "Confirmed").map(o => (
                    <option key={o.id} value={o.id}>
                      {o.id} - {o.customer}
                    </option>
                  ))}
                </select>
              </label>

              <label>Select Delivery Partner
                <select value={selectedBoy}
                  onChange={e => setSelectedBoy(e.target.value)}>
                  <option value="">Select delivery partner</option>
                  {deliveryBoys.map(b => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </label>

              <button className="primary-btn" onClick={assignDeliveryBoy}>
                Assign Delivery
              </button>
            </div>

            <h2>Delivery Partners</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>Name</th><th>Phone</th><th>Rating</th></tr>
                </thead>
                <tbody>
                  {deliveryBoys.map(b => (
                    <tr key={b.id}>
                      <td>{b.name}</td><td>{b.phone}</td><td>⭐ {b.rating}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2>Assigned Orders</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>Order</th><th>Customer</th><th>Delivery Partner</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {orders.filter(o => o.deliveryBoy).map(o => (
                    <tr key={o.id}>
                      <td>{o.id}</td><td>{o.customer}</td>
                      <td>{o.deliveryBoy}</td><td>{o.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {adminTab === "Customers" && (
          <>
            <h2>Registered Customers</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>Name</th><th>Email</th><th>Phone</th></tr>
                </thead>
                <tbody>
                  {users.map((u, i) => (
                    <tr key={i}>
                      <td>{u.name}</td><td>{u.email}</td><td>{u.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>
    </div>
  );

  // DELIVERY PARTNER DASHBOARD
  if (page === "delivery") {
    const assignedOrders = orders.filter(
      o => o.deliveryBoy === currentUser?.name
    );

    return (
      <div className="customer-app">
        <header className="customer-header">
          <h2>🛵 Foodie Delivery</h2>
          <button className="outline-btn" onClick={logout}>Logout</button>
        </header>

        <main className="customer-content">
          <h1>Welcome, {currentUser?.name}</h1>
          <h2>Your Assigned Orders</h2>

          {assignedOrders.length === 0 ? (
            <div className="empty-cart">
              <h3>No assigned orders currently.</h3>
            </div>
          ) : (
            <div className="orders-list">
              {assignedOrders.map(order => (
                <article className="order-card" key={order.id}>
                  <h3>{order.id}</h3>
                  <span className={`status ${statusClass(order.status)}`}>
                    {order.status}
                  </span>
                  <p><strong>Customer:</strong> {order.customer}</p>
                  <p><strong>Phone:</strong> {order.phone}</p>
                  <p><strong>Items:</strong> {order.item}</p>
                  <p><strong>Address:</strong> {order.address || "Not provided"}</p>
                  <p><strong>Amount:</strong> ₹{order.price}</p>

                  {order.status !== "Delivered" && (
                    <button className="primary-btn"
                      onClick={() => updateDeliveryStatus(order)}>
                      {order.status === "Assigned" ? "Pick Up Order" :
                       order.status === "Picked Up" ? "Start Delivery" :
                       "Mark as Delivered"}
                    </button>
                  )}
                </article>
              ))}
            </div>
          )}
        </main>
        {message && <p className="feedback floating-message">{message}</p>}
      </div>
    );
  }

  return (
    <div className="empty-message">
      <h2>Page not found</h2>
      <button className="primary-btn" onClick={() => goTo("welcome")}>
        Go Home
      </button>
    </div>
  );
}
