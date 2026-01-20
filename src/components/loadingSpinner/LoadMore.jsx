import "./LoadMore.css";
const LoadMore = () => {
  return (
    <div className="w-full flex items-center justify-center mx-auto py-2">
      <div className="lds-ellipsis">
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
    </div>
  );
};

export default LoadMore;
