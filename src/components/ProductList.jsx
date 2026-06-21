import { FaTrash, FaEdit } from "react-icons/fa";

function ProductList({ products, onDelete, onEdit }) {
  return (
    <div className="row">
      {products.map((urun) => (
        <div className="col-md-4 mb-3" key={urun.id}>
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5>{urun.ad}</h5>
              <p>Stok: {urun.miktar}</p>

              <button
                className="btn btn-danger btn-sm w-100 mb-2"
                onClick={() => onDelete(urun.id)}
              >
                <FaTrash /> Sil
              </button>

              <button
                className="btn btn-warning btn-sm w-100"
                onClick={() => onEdit(urun)}
              >
                <FaEdit /> Güncelle
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
