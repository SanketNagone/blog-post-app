const Loader = ({ text = 'Loading...' }) => {
  return (
    <div className="loader-wrap">
      <div className="loader-dot" />
      <p>{text}</p>
    </div>
  );
};

export default Loader;
