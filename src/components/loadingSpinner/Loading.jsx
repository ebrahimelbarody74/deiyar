import styles from "./Loading.module.css";
const Loading = ({ height = null }) => {
  return (
    <div
      className={styles.loading__container}
      style={{ height: height ? height : "" }}
    >
      <span className={styles.loader}></span>
    </div>
  );
};

export default Loading;
