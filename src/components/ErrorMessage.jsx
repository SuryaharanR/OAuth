// src/components/ErrorMessage.jsx
export default function ErrorMessage({ message }) {
  return (
    message && <p className="text-red-500 text-sm mt-2 text-center">{message}</p>
  );
}
