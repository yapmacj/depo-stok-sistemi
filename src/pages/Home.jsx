import { useState, useEffect } from "react";
import ProductForm from "../components/ProductForm";
import ProductList from "../components/ProductList";

function Home() {
  const [urunler, setUrunler] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loaded, setLoaded] = useState(false);

  // SAYFA AÇILINCA LOCALSTORAGE OKU
  useEffect(() => {
    const data = localStorage.getItem("urunler");
    if (data) {
      setUrunler(JSON.parse(data));
    }
    setLoaded(true);
  }, []);

  // HER DEĞİŞİMDE KAYDET (sadece ilk yükleme bittikten sonra)
  useEffect(() => {
    if (loaded) {
      localStorage.setItem("urunler", JSON.stringify(urunler));
    }
  }, [urunler, loaded]);

  const ekle = (urun) => {
    setUrunler([...urunler, urun]);
  };

  const guncelle = (guncelUrun) => {
    setUrunler(
      urunler.map((u) => (u.id === guncelUrun.id ? guncelUrun : u))
    );
  };

  const sil = (id) => {
    setUrunler(urunler.filter((u) => u.id !== id));
  };

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4 text-primary">📦 Depo Stok Sistemi</h1>

      <ProductForm
        onAdd={ekle}
        onUpdate={guncelle}
        editingProduct={editingProduct}
        clearEditing={() => setEditingProduct(null)}
      />

      <ProductList
        products={urunler}
        onDelete={sil}
        onEdit={(urun) => setEditingProduct(urun)}
      />
    </div>
  );
}

export default Home;
