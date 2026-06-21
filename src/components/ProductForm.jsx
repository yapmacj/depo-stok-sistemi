import { useState, useEffect } from "react";
import { FaPlus, FaEdit } from "react-icons/fa";
import { createProduct } from "../interfaces/Product";

function ProductForm({ onAdd, onUpdate, editingProduct, clearEditing }) {
  const [ad, setAd] = useState("");
  const [miktar, setMiktar] = useState("");

  // Güncelleme modunda formu doldur
  useEffect(() => {
    if (editingProduct) {
      setAd(editingProduct.ad);
      setMiktar(editingProduct.miktar);
    }
  }, [editingProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!ad || !miktar) return;

    if (editingProduct) {
      onUpdate({ ...editingProduct, ad, miktar });
      clearEditing();
    } else {
      onAdd(createProduct(ad, miktar));
    }

    setAd("");
    setMiktar("");
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 shadow mb-4">
      <input
        className="form-control mb-2"
        value={ad}
        onChange={(e) => setAd(e.target.value)}
        placeholder="Ürün adı"
      />

      <input
        className="form-control mb-3"
        type="number"
        value={miktar}
        onChange={(e) => setMiktar(e.target.value)}
        placeholder="Miktar"
      />

      <button className="btn btn-primary w-100" type="submit">
        {editingProduct ? (
          <>
            <FaEdit /> Güncelle
          </>
        ) : (
          <>
            <FaPlus /> Ekle
          </>
        )}
      </button>
    </form>
  );
}

export default ProductForm;
