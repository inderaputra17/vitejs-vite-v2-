import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { db, storage } from "../firebase/firebaseConfig.js";
import { addDoc, collection, query, where, onSnapshot } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function MerchantDashboard() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!image) return alert("Please upload an image");

    const imageRef = ref(storage, `products/${user.uid}/${image.name}`);
    await uploadBytes(imageRef, image);
    const downloadURL = await getDownloadURL(imageRef);

    await addDoc(collection(db, "products"), {
      name,
      price: Number(price),
      imageUrl: downloadURL,
      merchantId: user.uid,
      createdAt: new Date(),
    });

    setName("");
    setPrice("");
    setImage(null);
  };

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "products"),
      where("merchantId", "==", user.uid)
    );

    const unsub = onSnapshot(q, (snapshot) => {
      setProducts(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });

    return () => unsub();
  }, [user]);

  return (
    <div className="p-10 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Merchant Dashboard</h1>

      {/* Add product form */}
      <form onSubmit={handleAddProduct} className="space-y-4 bg-white p-6 rounded shadow">
        <input
          type="text"
          placeholder="Product Name"
          className="w-full border p-2 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Price (SGD)"
          className="w-full border p-2 rounded"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <input
          type="file"
          className="w-full"
          onChange={(e) => setImage(e.target.files[0])}
          required
        />

        <button className="w-full bg-black text-white py-2 rounded">
          Add Product
        </button>
      </form>

      {/* Display product list */}
      <div className="mt-8 grid grid-cols-2 gap-4">
        {products.map((p) => (
          <div key={p.id} className="bg-white rounded shadow p-3">
            <img src={p.imageUrl} alt="" className="w-full h-32 object-cover rounded" />
            <p className="font-bold mt-2">{p.name}</p>
            <p className="text-gray-600">${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
