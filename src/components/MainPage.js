import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowLeft,
  FaFacebookF,
  FaInstagram,
  FaTripadvisor,
} from "react-icons/fa";
const logo = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const bg = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const bg1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const bg2 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const bg3 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const bg4 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const kidsmenu = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const background = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const mkhotel = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
import {
  foodMenuData,
  drinkMenuData,
  winesMenuData,
  kidsMenuData,
  businessLunchMenuData,
  poolsidemenuData,
} from "./MenuData";
import { MdOutlineLocalPhone, MdPhone } from "react-icons/md";
import { CiLocationOn } from "react-icons/ci";

const MenuItem = ({ item, index }) => {
  const isWineItem = !!item.image;

  const splitNameWithYear = (name) => {
    const yearRegex = /\b(\d{4})\b$/;
    const match = name.match(yearRegex);
    if (match) {
      const year = match[0];
      const baseName = name.replace(year, "").trim();
      return { baseName, year };
    }
    return { baseName: name, year: null };
  };

  const { baseName, year } = item.name1
    ? splitNameWithYear(item.name1)
    : { baseName: item.name, year: null };

  return (
    <div
      data-aos="fade-up"
      key={index}
      className="flex flex-row justify-between items-start bg-[#A28A4C] rounded-lg py-3 px-3 shadow-md hover:shadow-lg transition-shadow duration-300 w-full cursor-pointer mb-2"
    >
      {isWineItem ? (
        <>
          <div className="flex flex-col w-full max-w-[70%]">
            <div className="flex flex-col">
              {item.nameAl && (
                <h4 className="text-start text-[16px] sm:text-[18px] text-[#F5F5F5] font-axiforma font-semibold">
                  {item.nameAl}
                </h4>
              )}
              {item.descriptionAl && (
                <p className="text-start text-[11px] sm:text-[12px] italic text-[#F5F5F5] font-axiforma mt-1 leading-relaxed">
                  {item.descriptionAl}
                </p>
              )}
              {(item.name || item.name1) && (
                <h4 className="text-start text-[19.90px] text-[#F5F5F5] font-axiforma font-semibold">
                  {baseName}
                  {year && <span className="text-[9px]"> {year}</span>}
                </h4>
              )}
              {item.description && (
                <p className="text-start text-[12.29px] italic text-[#F5F5F5] font-axiforma mt-1 leading-relaxed">
                  {item.description}
                </p>
              )}
            </div>
            <span className="text-start text-[16px] sm:text-[18px] font-axiforma text-[#F5F5F5] font-semibold mt-2">
              {item.price || item.time}
            </span>
          </div>
          {item.image && (
            <div className="flex-shrink-0 ml-3">
              <img
                src={item.image}
                alt={item.name || item.name1}
                className="w-20 h-20 object-cover rounded-lg"
                loading="lazy"
              />
            </div>
          )}
        </>
      ) : (
        <>
          <div className="flex flex-col sm:flex-row items-start w-full max-w-[80%]">
            {item.image && (
              <div className="flex-shrink-0 mr-4">
                <img
                  src={item.image}
                  alt={item.name || item.name1}
                  className="w-16 h-16 object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
            )}
            <div className="flex flex-col self-start">
              <div className="flex items-center space-x-2">
                {item.icon && (
                  <span className="text-[#F5F5F5] text-1xl sm:mb-0">
                    {item.icon}
                  </span>
                )}
                <div>
                  {item.nameAl && (
                    <h4 className="text-start text-[19.90px] text-[#F5F5F5] font-axiforma font-semibold">
                      {item.nameAl}
                    </h4>
                  )}
                  {item.descriptionAl && (
                    <p className="text-start text-[12.29px] italic text-[#F5F5F5] font-axiforma mt-1 leading-relaxed mb-2">
                      {item.descriptionAl}
                    </p>
                  )}
                  {(item.name || item.name1) && (
                    <h4 className="text-start text-[19.90px] text-[#F5F5F5] font-axiforma font-semibold">
                      {baseName}
                      {year && (
                        <span className="text-[11px] italic pr-2"> {year}</span>
                      )}
                    </h4>
                  )}
                  {item.description && (
                    <p className="text-start text-[12.29px] italic text-[#F5F5F5] font-axiforma mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="flex-shrink-0 min-w-[20%] text-right">
            <span className="text-[19.90px] font-axiforma text-[#F5F5F5] font-semibold">
              {item.price || item.time}
            </span>
          </div>
        </>
      )}
    </div>
  );
};

const ClickableList = ({ items, onClick }) => (
  <div className="space-y-4 mx-3">
    {items.map((item, index) => (
      <div
        key={index}
        className="bg-[#A28A4C] rounded-lg py-4 px-3 shadow-md hover:shadow-lg mt-3 transition-shadow duration-300 cursor-pointer"
        onClick={() => onClick(item)}
      >
        <h4 className="text-[19.90px] text-[#F5F5F5] font-axiforma font-semibold">
          {item.label}
        </h4>
        <span className="text-[16px] text-[#F5F5F5] font-axiforma">
          {item.description}
        </span>
        {item.subtitle && (
          <p className="text-[14px] text-[#F5F5F5] font-axiforma">
            {item.subtitle}
          </p>
        )}
      </div>
    ))}
  </div>
);

const MenuSection = ({ menuData }) => {
  const [selectedDiningOption, setSelectedDiningOption] = useState(
    menuData === foodMenuData ? null : "direct"
  );
  const [openCategory, setOpenCategory] = useState(null);

  const diningOptionsSection = menuData.find(
    (section) => section.category === "Dining Options"
  );
  const diningOptions = diningOptionsSection ? diningOptionsSection.items : [];

  const categories = menuData
    .filter((section) => section.category !== "Dining Options")
    .filter((section) => {
      if (selectedDiningOption === "direct") {
        return true;
      }
      return section.availableFor
        ? section.availableFor.includes(selectedDiningOption)
        : true;
    });

  const toggleCategory = (category) => {
    setOpenCategory((prev) => (prev === category ? null : category));
  };

  if (!selectedDiningOption) {
    return (
      <ClickableList
        items={diningOptions.map((item) => ({
          label: item.name,
          subtitle: item.time,
          description: item.description,
        }))}
        onClick={(item) => setSelectedDiningOption(item.label)}
      />
    );
  }

  if (selectedDiningOption === "Buffet") {
    return (
      <div className="mx-3">
        <div className="flex items-center mb-4">
          <button
            onClick={() => setSelectedDiningOption(null)}
            className="text-[#F5F5F5] mr-4"
          >
            <FaArrowLeft />
          </button>
          <h3 className="text-[23px] text-[#F5F5F5]">{selectedDiningOption}</h3>
        </div>
        <div className="bg-[#CDAB61] rounded-xl shadow-lg p-4 w-[90%] sm:w-[85%] m-auto">
          <p className="text-[23px] text-[#F5F5F5] font-axiforma">
            Join us at the Breakfast Area (1st Floor)
            <br />
            Weekend | 07:00 – 11:00
          </p>
        </div>
      </div>
    );
  }

  if (selectedDiningOption === "Business Lunch" && menuData === foodMenuData) {
    const pricingData =
      businessLunchMenuData.find((cat) => cat.category === "Pricing")?.items ||
      [];
    const businessLunchCategories = businessLunchMenuData.filter(
      (cat) => cat.category !== "Pricing"
    );

    return (
      <div className="w-[100%] sm:w-[90%] lg:w-[80%] m-auto">
        <div className="flex items-center mb-8 mx-3">
          <button
            onClick={() => setSelectedDiningOption(null)}
            className="text-[#F5F5F5] mr-4 transition-colors duration-200"
          >
            <FaArrowLeft />
          </button>
          <h3 className="text-[23px] text-[#F5F5F5]">{selectedDiningOption}</h3>
        </div>
        <AnimatePresence>
          <motion.div
            key="business-lunch-menu"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="bg-[#CDAB61] rounded-xl shadow-2xl p-6"
          >
            <div className="bg-[#CDAB61] rounded-lg p-6 mb-10">
              <div className="w-24 h-1 bg-[#CDAB61] mx-auto mb-6 rounded"></div>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                {pricingData.map((item, index) => (
                  <div
                    key={index}
                    className="bg-[#A28A4C] rounded-lg p-5 shadow-lg transition-all duration-300 border border-[#CDAB61]"
                  >
                    <p className="text-[18px] text-[#F5F5F5] font-axiforma">
                      {item.name}
                    </p>
                    <p className="text-[26px] text-[#F5F5F5] font-axiforma font-bold mt-3 text-center">
                      {item.price}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {businessLunchCategories.map((cat, catIndex) => (
                <div key={cat.category}>
                  <div
                    className="bg-[#A28A4C] rounded-lg py-4 px-4 transition-all duration-300 cursor-pointer border border-[#CDAB61]"
                    onClick={() => toggleCategory(cat.category)}
                  >
                    <h4 className="text-[22px] text-[#F5F5F5] font-axiforma font-semibold">
                      {cat.category}
                    </h4>
                  </div>
                  <AnimatePresence>
                    {openCategory === cat.category && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="bg-[#CDAB61] rounded-b-xl shadow-lg p-4 space-y-4 mt-2"
                      >
                        {cat.items.map((item, index) => (
                          <MenuItem item={item} index={index} key={index} />
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  if (selectedDiningOption === "Breakfast" && menuData === foodMenuData) {
    const breakfastCategory = categories.find(
      (cat) => cat.category === "Mëngjesi / Breakfast"
    );
    if (breakfastCategory) {
      return (
        <div className="mx-3">
          <div className="flex items-center mb-4">
            <button
              onClick={() => setSelectedDiningOption(null)}
              className="text-[#F5F5F5] mr-4"
            >
              <FaArrowLeft />
            </button>
            <h3 className="text-[23px] text-[#F5F5F5]">
              {selectedDiningOption}
            </h3>
          </div>
          <div className="bg-[#CDAB61] rounded-b-xl shadow-lg p-2 space-y-4 w-[100%] sm:w-[80%] m-auto">
            {breakfastCategory.items.map((item, index) => (
              <MenuItem item={item} index={index} key={index} />
            ))}
          </div>
        </div>
      );
    }
  }

  // Handle all categories for À La Carte Menu and other menus
  return (
    <div className="mx-3">
      {menuData === foodMenuData && (
        <div className="flex items-center mb-4">
          <button
            onClick={() => setSelectedDiningOption(null)}
            className="text-[#F5F5F5] mr-4"
          >
            <FaArrowLeft />
          </button>
          <h3 className="text-[23px] text-[#F5F5F5]">{selectedDiningOption}</h3>
        </div>
      )}
      <AnimatePresence>
        <motion.div
          key={selectedDiningOption}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          <div className="space-y-4">
            {categories.map((cat) => (
              <div key={cat.category}>
                <div
                  className="bg-[#A28A4C] rounded-lg py-6 px-3 shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer"
                  onClick={() => toggleCategory(cat.category)}
                >
                  <h4 className="text-[19.90px] text-[#F5F5F5] font-axiforma font-semibold">
                    {cat.category}
                  </h4>
                </div>
                <AnimatePresence>
                  {openCategory === cat.category && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="bg-[#CDAB61] rounded-b-xl shadow-lg p-2 space-y-4 w-[100%] sm:w-[80%] m-auto mt-2"
                    >
                      {cat.subcategory && (
                        <p className="subcategory text-[16px] italic text-[#F5F5F5] font-axiforma">
                          {cat.subcategory}
                        </p>
                      )}
                      {cat.note && (
                        <p className="note text-[16px] text-[#F5F5F5] font-axiforma">
                          {cat.note}
                        </p>
                      )}
                      {cat.items.map((item, index) => (
                        <MenuItem item={item} index={index} key={index} />
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const MainPage = () => {
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#CDAB61]">
      <nav className="bg-[#6B2D3C] text-[#F5F5F5] py-5 px-6">
        <img
          src={mkhotel}
          className="flex justify-center items-center m-auto w-54 h-8 object-cover"
          alt="MK Hotel Logo"
        />
      </nav>

      <div
        className="relative w-full py-12"
        style={{
          backgroundImage: `url(${background})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/70"></div>
        <div className="relative flex flex-col justify-start items-start mb-6 pl-3">
          <div data-aos="flip-right" className="flex justify-start">
            <img
              src={logo}
              alt="Bones Restaurant Logo"
              className="w-24 h-full mb-3 object-cover"
            />
          </div>
          <h1
            data-aos="fade-down"
            className="text-4xl sm:text-5xl shell font-axiforma text-[#CDAB61] text-center !mb-4 block"
          >
            Menu
          </h1>
          <h2
            data-aos="fade-down"
            className="text-[26.5px] font-axiforma text-[#CDAB61] text-center !mb-4 block"
          >
            Bones Steakhouse Tirana
          </h2>
          <p
            data-aos="fade-down"
            className="text-1xl sm:text-1xl font-axiforma text-[#CDAB61] text-start !mb-10 block max-w-3xl w-[90%]"
          >
            You've just entered a world where quality meets flavor, and every
            meal tells a story. At Bones, we don't just serve food - we create
            experiences :)
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto menu-container py-0 ">
        <div className="flex flex-col ">
          <div>
            <div
              data-aos="fade-right"
              onClick={() => toggleMenu("food")}
              className="bg-[#A38B4F] shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
            >
              <h2 className="text-[24.5px] font-axiforma font-bold text-[#F5F5F5] py-4">
                Bones Restaurant Menu
              </h2>
              <div className="relative h-48">
                <img
                  src={bg}
                  alt="Food Menu"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <AnimatePresence>
              {openMenu === "food" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="mb-3 mt-2"
                >
                  <MenuSection menuData={foodMenuData} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div>
            <div
              data-aos="fade-right"
              onClick={() => toggleMenu("drinks")}
              className="bg-[#A38B4F] shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
            >
              <h2 className="text-[24.5px] font-axiforma font-bold text-[#F5F5F5] py-4">
                Beverages / Pije
              </h2>
              <div className="relative h-52">
                <img
                  src={bg1}
                  alt="Beverages Menu"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <AnimatePresence>
              {openMenu === "drinks" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="mt-8 px-4 sm:px-6 lg:px-8 mb-3"
                >
                  <MenuSection menuData={drinkMenuData} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div>
            <div
              data-aos="fade-right"
              onClick={() => toggleMenu("wines")}
              className="bg-[#A38B4F] shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
            >
              <h2 className="text-[24.5px] font-axiforma font-bold text-[#F5F5F5] py-4">
                Wines / Vera
              </h2>
              <div className="relative h-48">
                <img
                  src={bg2}
                  alt="Wines Menu"
                  className="w-full h-full object-cover "
                />
              </div>
            </div>
            <AnimatePresence>
              {openMenu === "wines" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="mt-8 px-4 sm:px-6 lg:px-8 mb-3"
                >
                  <MenuSection menuData={winesMenuData} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div>
            <div
              data-aos="fade-right"
              onClick={() => toggleMenu("kids")}
              className="bg-[#A38B4F] shadow-lg  overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
            >
              <h2 className="text-[24.5px]  font-axiforma font-bold text-[#F5F5F5] py-4">
                Kids Menu / Menu për Fëmijë
              </h2>
              <div className="relative h-48">
                <img
                  src={kidsmenu}
                  alt="Kids Menu"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <AnimatePresence>
              {openMenu === "kids" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="mt-8 pb-3 px-4 sm:px-6 lg:px-8"
                >
                  <MenuSection menuData={kidsMenuData} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div>
            <div
              data-aos="fade-right"
              onClick={() => toggleMenu("poolside")}
              className="bg-[#A38B4F] shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
            >
              <h2 className="text-[24.5px] font-axiforma font-bold text-[#F5F5F5] py-4">
                Pool
              </h2>
              <div className="relative h-48">
                <img
                  src={bg4}
                  alt="Poolside Menu"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <AnimatePresence>
              {openMenu === "poolside" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="mt-8 px-4 sm:px-6 lg:px-8"
                >
                  <MenuSection menuData={poolsidemenuData} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <footer className="mt-12 mb-8 pt-8 text-[#114A4E] font-axiforma flex border-t">
        <div className="flex flex-col sm:flex-row justify-between items-start text-start sm:text-center space-y-6 sm:space-y-0 sm:space-x-8 px-4 w-full">
          <div className="flex-1 mb-2 sm:mb-0">
            <p className="text-[20px] font-semibold text-[#114A4E]">Contact</p>
            <div className="flex items-center justify-center gap-2 my-1">
              <MdOutlineLocalPhone className="w-6 h-6" />
              <a
                href="tel:+000000000 000 000"
                className="text-[15px] font-normal hover:underline"
              >
                +000 000 000
              </a>
            </div>
            <div className="flex justify-start sm:justify-center items-center space-x-4 mt-2">
              <a
                href="https://example.invalid"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF className="w-6 h-6 text-[#114A4E] hover:text-[#0d3b3f] transition-colors" />
              </a>
              <a
                href="https://example.invalid"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram className="w-6 h-6 text-[#114A4E] hover:text-[#0d3b3f] transition-colors" />
              </a>
              <a
                href="https://example.invalid"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaTripadvisor className="w-6 h-6 text-[#114A4E] hover:text-[#0d3b3f] transition-colors" />
              </a>
            </div>
          </div>

          <div className="flex-1 mb-6 sm:mb-0 ">
            <p className="text-[20px] font-semibold text-[#114A4E]">Location</p>
            <div className="flex items-start justify-center gap-2">
              <CiLocationOn className="w-6 h-6" />
              <p className="text-[16px]">
                Tirana Business Park
                <br />
                Rinas Road, Tirana | Albania
              </p>
            </div>
          </div>

          <div className="flex-1 mb-6 sm:mb-0">
            <p className="text-[20px] font-semibold text-[#114A4E]">
              Open Hours
            </p>
            <p className="text-[16px]">Mon - Sun</p>
            <p className="text-[16px]">7:00 AM - 11:00 PM</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainPage;
