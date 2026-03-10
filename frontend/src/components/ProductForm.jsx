import React, { useState } from "react";
import { createProducts } from "../apis/productApi";

const ProductForm = () => {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProduct({
      ...product,
      [name]: value,
    });
  };

  const handleImage = (e) => {
    setProduct({
      ...product,
      image: e.target.files[0],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Product Data:", product);
    const data = await createProducts(product)
    alert("Product Submitted!");

    setProduct({
      name: "",
      price: "",
      image: null,
    });
  };

  const styles = {
    container: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "#f4f6f9",
      fontFamily: "Arial, Helvetica, sans-serif",
    },

    form: {
      background: "white",
      padding: "30px",
      width: "350px",
      borderRadius: "10px",
      boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
      display: "flex",
      flexDirection: "column",
    },

    title: {
      textAlign: "center",
      marginBottom: "20px",
    },

    label: {
      marginTop: "10px",
      fontWeight: "600",
    },

    input: {
      padding: "8px",
      marginTop: "5px",
      border: "1px solid #ccc",
      borderRadius: "5px",
    },

    button: {
      marginTop: "20px",
      padding: "10px",
      background: "#007bff",
      border: "none",
      color: "white",
      fontSize: "16px",
      borderRadius: "5px",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleSubmit}>
        <h2 style={styles.title}>Add Product</h2>

        <label style={styles.label}>Product Name</label>
        <input
          style={styles.input}
          type="text"
          name="name"
          value={product.name}
          onChange={handleChange}
          required
        />

        <label style={styles.label}>Price</label>
        <input
          style={styles.input}
          type="number"
          name="price"
          value={product.price}
          onChange={handleChange}
          required
        />

        <label style={styles.label}>Product Image</label>
        <input
          style={styles.input}
          type="file"
          accept="image/*"
          onChange={handleImage}
          required
        />

        <button style={styles.button} type="submit">
          Add Product
        </button>
      </form>
    </div>
  );
};

export default ProductForm;