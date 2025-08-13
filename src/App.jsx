import { useState } from "react";
import { motion } from "motion/react";

import { Receipt, Soup, Wifi } from "lucide-react";
import { Visa } from "./visa";
import { Mastercard } from "./masterCard";

const transactions = [
  {
    id: "#67593",
    name: "netflix",
    type: "subscription",
    icon: Receipt,
    amount: 6.99,
    date: "january 02",
    time: "02:52 pm",
    paymentMethod: {
      type: "Credit Card",
      icon: <Visa />,
      account: "XXXX 9342",
    },
  },
  {
    id: "#67594",
    name: "orange",
    type: "mobile recharge",
    icon: Wifi,
    amount: 4.05,
    date: "january 13",
    time: "10:00 am",
    paymentMethod: {
      type: "Credit Card",
      icon: <Visa />,
      account: "XXXX 9342",
    },
  },
  {
    id: "#67595",
    name: "spotify",
    type: "subscription",
    icon: Receipt,
    amount: 5.01,
    date: "january 24",
    time: "01:30 pm",
    paymentMethod: {
      type: "Credit Card",
      icon: <Mastercard />,
      account: "XXXX 0156",
    },
  },
  {
    id: "#67596",
    name: "figma",
    type: "subscription",
    icon: Receipt,
    amount: 15.15,
    date: "january 29",
    time: "07:45 am",
    paymentMethod: {
      type: "Credit Card",
      icon: <Visa />,
      account: "XXXX 9342",
    },
  },
  {
    id: "#67597",
    name: "rāmen",
    type: "restaurant",
    icon: Soup,
    amount: 12.05,
    date: "febuary 05",
    time: "09:15 am",
    paymentMethod: {
      type: "Credit Card",
      icon: <Mastercard />,
      account: "XXXX 0156",
    },
  },
];

const App = () => {
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  return (
    <section className="w-full h-dvh flex justify-center items-center">
      {selectedTransaction != null && (
        <TransactionWrapper
          transaction={selectedTransaction}
          setSelectedTransaction={setSelectedTransaction}
        />
      )}
      <motion.div
        key="transactions-list"
        layoutId="wrapper"
        className="bg-white shadow border-[1.5px] border-black/10 w-80 p-4 rounded-3xl"
      >
        <h2 className="font-medium text-gray-700">Transactions</h2>
        <section className="my-3 flex flex-col gap-4">
          {transactions.map((item) => (
            <div
              key={item.id}
              className="flex justify-between cursor-default"
              onClick={() => setSelectedTransaction(item)}
            >
              <div className=" flex items-center gap-2">
                <motion.div
                  layoutId={`icon-${item.id}`}
                  className="w-12 h-12 bg-black flex justify-center items-center"
                  animate={{ borderRadius: 24 }}
                  style={{ borderRadius: 24 }}
                >
                  <Icon className="fill-white" size={32} />
                </motion.div>
                <motion.div
                  layoutId={`header-${item.id}`}
                  className="flex flex-col gap-1"
                >
                  <h3 className=" leading-none capitalize font-medium">
                    {item.name}
                  </h3>
                  <h4 className="leading-none capitalize text-gray-500">
                    {item.type}
                  </h4>
                </motion.div>
              </div>
              <motion.span
                layoutId={`amount-${item.id}`}
                className="font-medium text-gray-500"
              >
                -${item.amount}
              </motion.span>
            </div>
          ))}
        </section>
        <motion.button className="w-full py-2 rounded-xl flex justify-center items-center gap-1 bg-gray-200 text-gray-800">
          <span>All Transactions</span>
          <ArrowRight size={16} />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default App;

export function TransactionWrapper({ transaction, setSelectedTransaction }) {
  return (
    <motion.div
      key="transaction-detail"
      layoutId="wrapper"
      className="absolute bg-white shadow border-[1.5px] border-black/10 w-80 p-4 rounded-3xl flex flex-col gap-4 cursor-default"
    >
      <div className="flex justify-between">
        <motion.div
          layoutId={`icon-${transaction.id}`}
          className="w-14 h-14 bg-black flex items-center justify-center"
          style={{ borderRadius: 12 }}
        >
          {transaction.icon}
        </motion.div>

        <span
          onClick={() => setSelectedTransaction(null)}
          className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-400 cursor-pointer"
        >
          <X size={20} className="stroke-white" />
        </span>
      </div>
      <div className="flex justify-between">
        <motion.div layoutId={`header-${transaction.id}`}>
          <h3 className="leading-none capitalize font-medium">
            {transaction.name}
          </h3>
          <h4 className="leading-none capitalize text-gray-500">
            {transaction.type}
          </h4>
        </motion.div>
        <motion.span
          layoutId={`amount-${transaction.id}`}
          className="font-medium text-gray-500"
        >
          -${transaction.amount}
        </motion.span>
      </div>
      <div className="w-full border-b-2 border-dotted border-gray-300" />
      <div className="flex flex-col text-sm text-gray-500">
        <span className="capitalize">{transaction.id}</span>
        <span className="capitalize">{transaction.date}</span>
        <span className="capitalize">{transaction.time}</span>
      </div>
      <div className="w-full border-b-2 border-dotted border-gray-300" />
      <div className="flex flex-col text-sm text-gray-500">
        <span>
          Paid via <span>{transaction.paymentMethod.type}</span>
        </span>
        <div className="flex items-center gap-2">
          <span>{transaction.paymentMethod.account}</span>
          <span>{transaction.paymentMethod.icon}</span>
        </div>
      </div>
    </motion.div>
  );
}
