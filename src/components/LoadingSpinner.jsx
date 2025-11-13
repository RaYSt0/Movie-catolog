import '../styles/components/LoadingSpinner.css';
export default function LoadingSpinner() {
  return (
    <div className="loading-spinner">
      <div className="loading-spinner__icon"></div>
      <p>Загрузка фильмов...</p>
    </div>
  );
}