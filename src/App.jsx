import { useState } from "react";

export default function App() {
  const [productos, setProductos] = useState(["", "", "", "", ""]);
  const [subtotal, setSubtotal] = useState(0);
  const [descuento, setDescuento] = useState(0);
  const [total, setTotal] = useState(0);
  const [mensaje, setMensaje] = useState("");

  // Función para manejar los cambios de cada input
  const handleChange = (index, value) => {
    const nuevos = [...productos];
    nuevos[index] = value;
    setProductos(nuevos);
  };

  // Cálculo del descuento
  const calcular = () => {
    if (productos.some(p => p === "" || isNaN(p))) {
      setMensaje("⚠️ Todos los campos deben ser números válidos.");
      return;
    }

    const nums = productos.map(Number);
    const suma = nums.reduce((acc, val) => acc + val, 0);
    setSubtotal(suma);

    let porc = 0;
    if (suma >= 1000 && suma <= 4999.99) porc = 10;
    else if (suma >= 5000 && suma <= 8999.99) porc = 20;
    else if (suma >= 9000 && suma <= 12999.99) porc = 30;
    else if (suma >= 13000) porc = 40;

    setDescuento(porc);
    setTotal(suma - (suma * porc / 100));
    setMensaje("");
  };

  // Limpiar formulario
  const limpiar = () => {
    setProductos(["", "", "", "", ""]);
    setSubtotal(0);
    setDescuento(0);
    setTotal(0);
    setMensaje("");
  };

    return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-500 to-pink-500 p-6">
      <h1 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
        🛒 Calculadora de Descuentos
      </h1>

      <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md space-y-4">
        {productos.map((valor, i) => (
          <input
            key={i}
            type="number"
            placeholder={`Producto ${i + 1}`}
            value={valor}
            onChange={(e) => handleChange(i, e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        ))}

        <div className="flex gap-4 mt-4">
          <button
            onClick={calcular}
            className="flex-1 bg-green-500 text-white p-3 rounded-lg hover:bg-green-600"
          >
            Calcular
          </button>
          <button
            onClick={limpiar}
            className="flex-1 bg-red-500 text-white p-3 rounded-lg hover:bg-red-600"
          >
            Limpiar
          </button>
        </div>

        {mensaje && (
          <p className="text-red-600 font-semibold mt-2">{mensaje}</p>
        )}

        <div className="mt-4 space-y-2 text-gray-800">
          <p><strong>Subtotal:</strong> L{subtotal.toFixed(2)}</p>
          <p><strong>Descuento {descuento}%:</strong> L{(subtotal * descuento / 100).toFixed(2)}</p>
          <p><strong>Total a Pagar:</strong> L{total.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}
