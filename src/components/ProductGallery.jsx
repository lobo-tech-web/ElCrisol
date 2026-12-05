import { useState } from "react";
import { Dialog, DialogContent, DialogTitle, IconButton } from "@mui/material";
import CloseRounded from "@mui/icons-material/CloseRounded";
import AddRounded from "@mui/icons-material/AddRounded";
import WhatsApp from "@mui/icons-material/WhatsApp";
import { bakery, categories, products } from "../data/bakery";

export default function ProductGallery({ featured = false }) {
  const [category, setCategory] = useState("Todos");
  const [selected, setSelected] = useState(null);
  const visible = products.filter(
    (p) =>
      (!featured || p.featured) &&
      (category === "Todos" || p.category === category),
  );
  return (
    <>
      {!featured && (
        <div className="filters" aria-label="Filtrar productos">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "selected" : ""}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      )}

      <div className="product-grid">
        {visible.map((product) => (
          <article className="product" key={product.id}>
            <button
              className={`product-photo photo-${product.id}`}
              onClick={() => setSelected(product)}
              aria-label={`Ver ${product.name}`}
            >
              <img
                src={`/images/${product.image}.jpg`}
                alt={product.name}
                loading="lazy"
                width="960"
                height="1280"
              />
              <span className="photo-action">
                <AddRounded />
              </span>
            </button>
            <span className="category">{product.category}</span>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
          </article>
        ))}
      </div>

      <Dialog
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        maxWidth="sm"
        fullWidth
        aria-labelledby="product-dialog-title"
      >
        {selected && (
          <>
            <DialogTitle id="product-dialog-title" sx={{ pr: 7 }}>
              {selected.name}
              <IconButton
                aria-label="Cerrar detalle"
                onClick={() => setSelected(null)}
                sx={{ position: "absolute", right: 12, top: 12 }}
              >
                <CloseRounded />
              </IconButton>
            </DialogTitle>
            <DialogContent>
              <img
                className="detail-image"
                src={`/images/${selected.image}.jpg`}
                alt={selected.name}
              />
              <p>{selected.description}</p>
              <p>Consultanos por las variedades y la disponibilidad.</p>
              <a
                className="button"
                target="_blank"
                rel="noreferrer"
                href={`https://wa.me/542915053225?text=${encodeURIComponent(`Hola ${bakery.name}, quisiera consultar por ${selected.name.toLowerCase()}.`)}`}
              >
                <WhatsApp /> Consultar por WhatsApp
              </a>
            </DialogContent>
          </>
        )}
      </Dialog>
    </>
  );
}
