import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [carrito, setCarrito] = useState(() => {
    try {
      const carritoGuardado = localStorage.getItem("urbanstep-carrito");
      return carritoGuardado ? JSON.parse(carritoGuardado) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("urbanstep-carrito", JSON.stringify(carrito));
  }, [carrito]);

  const agregarAlCarrito = (producto) => {
    setCarrito((carritoAnterior) => {
      const existe = carritoAnterior.find(
        (item) => String(item.id) === String(producto.id)
      );

      if (existe) {
        return carritoAnterior.map((item) =>
          String(item.id) === String(producto.id)
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }

      return [...carritoAnterior, { ...producto, cantidad: 1 }];
    });
  };

  const aumentarCantidad = (id) => {
    setCarrito((carritoAnterior) =>
      carritoAnterior.map((producto) =>
        String(producto.id) === String(id)
          ? { ...producto, cantidad: producto.cantidad + 1 }
          : producto
      )
    );
  };

  const disminuirCantidad = (id) => {
    setCarrito((carritoAnterior) =>
      carritoAnterior
        .map((producto) =>
          String(producto.id) === String(id)
            ? { ...producto, cantidad: producto.cantidad - 1 }
            : producto
        )
        .filter((producto) => producto.cantidad > 0)
    );
  };

  const eliminarDelCarrito = (id) => {
    setCarrito((carritoAnterior) =>
      carritoAnterior.filter(
        (producto) => String(producto.id) !== String(id)
      )
    );
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  const cantidadCarrito = carrito.reduce(
    (total, producto) => total + producto.cantidad,
    0
  );

  const totalCarrito = carrito.reduce(
    (total, producto) =>
      total + Number(producto.precio) * producto.cantidad,
    0
  );

  return (
    <CartContext.Provider
      value={{
        carrito,
        agregarAlCarrito,
        aumentarCantidad,
        disminuirCantidad,
        eliminarDelCarrito,
        vaciarCarrito,
        cantidadCarrito,
        totalCarrito,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const contexto = useContext(CartContext);

  if (!contexto) {
    throw new Error("useCart debe usarse dentro de CartProvider");
  }

  return contexto;
}

export default CartContext;