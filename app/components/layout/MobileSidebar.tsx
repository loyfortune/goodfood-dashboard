import { BiSolidInfoSquare } from "react-icons/bi";
import { FiBarChart2, FiChevronLeft } from "react-icons/fi";
import {
  IoChatbubbleEllipses,
  IoSettingsSharp,
  IoWallet,
} from "react-icons/io5";
import { LuText } from "react-icons/lu";
import { PiShoppingCartSimpleFill } from "react-icons/pi";
import { RiUser3Fill } from "react-icons/ri";

const MobileSidebar = ({
  hidden,
  hideSidebar,
}: {
  hidden: boolean;
  hideSidebar: () => void;
}) => {
  return (
    <section
      className={`bg-[#F1F2F7] fixed top-0 h-full
      left-0 w-60 dark:bg-gray-800 z-25
      ${hidden && "hidden"}`}
    >
      <div className="flex items-center justify-between
      p-5.5 pl-8 border-b border-[#C8CBD9]
      dark:border-gray-500">
        <div
          className="flex items-center gap-2 w-full
         font-bold"
        >
          <span
            className="py-1 px-2.5 text-white rounded-full
          bg-[#5A67BA]"
          >
            G
          </span>
          <h1 className="tracking-[0.5px] text-[#5A67BA]">GOODFOOD</h1>
        </div>
        <button
          className="cursor-pointer text-lg
         text-gray-500"
          onClick={hideSidebar}
        >
          <FiChevronLeft />
        </button>
      </div>
      <div className="my-8 flex flex-col gap-y-2.5 px-2">
        <h3
          className="text-gray-500 font-normal text-sm
          tracking-[1px] dark:text-white pl-6"
        >
          MENU
        </h3>
        <div
          className="flex items-center text-sm gap-3
          text-[#5A6ACF] rounded-[5px] px-6 py-3 w-full
          bg-[#707FDD]/15"
        >
          <div
            className="p-1 rounded-lg text-white
            bg-[#5A6ACF]"
          >
            <FiBarChart2 className="text-base" />
          </div>
          Dashboard
        </div>
        <div
          className="flex items-center text-sm
          text-gray-500 dark:text-gray-300 w-full
          px-6 py-2 gap-3"
        >
          <PiShoppingCartSimpleFill className="text-[#A6ABC8] text-xl" />
          Food Order
        </div>
        <div
          className="flex items-center text-sm
          text-gray-500 dark:text-gray-300 w-full
          px-6 gap-3 py-2"
        >
          <div
            className="p-1 rounded-md bg-[#A6ABC8]
            text-white"
          >
            <LuText />
          </div>
          Manage Menu
        </div>
        <div
          className="flex items-center text-sm
          text-gray-500 dark:text-gray-300 w-full
          px-6 py-2 gap-3"
        >
          <IoChatbubbleEllipses className="text-[#A6ABC8] text-xl" />
          Customer Review
        </div>
      </div>
      <div className="flex flex-col gap-y-2.5 px-2">
        <h3
          className="text-gray-500 font-normal
          text-sm tracking-[1px] dark:text-white pl-6"
        >
          OTHERS
        </h3>
        <div
          className="flex items-center text-sm
          text-gray-500 dark:text-gray-300 w-full
          px-6 py-2 gap-3"
        >
          <IoSettingsSharp
            className="text-[#A6ABC8]
            text-xl"
          />
          Settings
        </div>
        <div
          className="flex items-center text-sm
          text-gray-500 dark:text-gray-300 w-full
          px-6 py-2 gap-3"
        >
          <IoWallet className="text-xl text-[#A6ABC8]" />
          Payment
        </div>
        <div
          className="flex items-center text-sm
          text-gray-500 dark:text-gray-300 w-full
          px-6 py-2 gap-3"
        >
          <RiUser3Fill className="text-[#A6ABC8] text-xl" />
          Accounts
        </div>
        <div
          className="flex items-center text-sm
          text-gray-500 dark:text-gray-300 w-full
          px-6 py-2 gap-3"
        >
          <BiSolidInfoSquare className="text-[#A6ABC8] text-xl" />
          Help
        </div>
      </div>
    </section>
  );
};

export default MobileSidebar;
