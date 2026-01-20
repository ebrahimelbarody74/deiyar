import { ClickAwayListener } from "@mui/material";
import PropTypes from "prop-types";
import { setCurrency } from "../../features/mainState/mainStateSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
const HeaderCurrencyList = ({ open, setOpen, currencies }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onClose = (item, e) => {
    if (item) {
      dispatch(setCurrency(item.code));
      setOpen(false);
      navigate(`?currency=${item.code}`);
      window.location.reload();
      return;
    } else {
      if (e?.target?.id === "change-currency-btn") return;
      setOpen(false);
    }
  };

  if (!open || !currencies) return;
  return (
    <>
      {open && (
        <ClickAwayListener onClickAway={(e) => onClose("", e)}>
          <ul
            className=" flex flex-col items-center justify-center divide-y border border-gray-200
           list-none bg-gray-50 z-[1000] w-[80px] shadow-lg  rounded-md overflow-hidden"
          >
            {currencies?.data?.map((item) => (
              <li
                onClick={() => onClose(item)}
                className="w-full flex items-center justify-center p-2 text-[11px] text-neutral-700 cursor-pointer hover:text-white hover:bg-blue-400  mx-auto"
                key={item.currency_id}
              >
                {item.symbol}
              </li>
            ))}
          </ul>
        </ClickAwayListener>
      )}
    </>
  );
};

HeaderCurrencyList.propTypes = {
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
  currencies: PropTypes.object.isRequired,
};

export default HeaderCurrencyList;
