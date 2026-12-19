import React from "react";

const MenuSection = ({
  title,
  menuData,
  onDiningOptionClick,
  onCategoryClick,
  selectedDiningOption,
}) => {
  return (
    <div className="mb-12">
      {menuData.map((section) => (
        <div key={section.category} className="mb-8" data-aos="zoom-in">
          <div className="relative text-[#F5F5F5] bg-[#CDAB61] rounded-md shadow-sm overflow-hidden mt-5 m-auto w-[100%] sm:w-[80%]">
            <div className="relative h-24 sm:h-24 rounded-xl bg-[#A28A4C]">
              <div className="absolute inset-0 flex items-center justify-between px-6">
                <h3 className="text-[23px]">{section.category}</h3>
              </div>
            </div>
          </div>
          <div className="bg-[#CDAB61] rounded-b-xl shadow-lg p-2 space-y-4 w-[100%] sm:w-[80%] m-auto">
            {section.items.map((item, index) => (
              <div
                data-aos="fade-up"
                key={index}
                className="flex flex-row justify-between items-start bg-[#A28A4C] rounded-lg py-3 px-3 shadow-md hover:shadow-lg transition-shadow duration-300 w-full cursor-pointer"
                onClick={() =>
                  section.category === "Dining Options"
                    ? onDiningOptionClick(item.name)
                    : onCategoryClick(section.category)
                }
              >
                <div className="flex flex-col sm:flex-row items-start w-full max-w-[80%]">
                  <div className="flex flex-col self-start sm:self-start">
                    <div className="flex items-center space-x-2">
                      {item.icon && (
                        <span className="text-[#F5F5F5] text-1xl sm:mb-0">
                          {item.icon}
                        </span>
                      )}
                      <div>
                        <h4 className="text-[17px] text-start sm:text-start text-[#F5F5F5] font-axiforma font-semibold">
                          {item.name || item.name1}
                        </h4>
                        {item.name1 && item.name && (
                          <h4 className="text-[17px] text-start sm:text-start text-[#F5F5F5] font-axiforma font-semibold">
                            {item.name1}
                          </h4>
                        )}
                      </div>
                    </div>
                    {item.description && (
                      <p className="text-[12px] italic text-start sm:text-start text-[#F5F5F5] font-axiforma mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                    {item.nameAl && (
                      <div className="flex items-center space-x-2 mt-3 sm:flex-row">
                        {item.icon && (
                          <span className="text-[#F5F5F5] text-1xl">
                            {item.icon}
                          </span>
                        )}
                        <h4 className="text-[20px] font-semibold text-start sm:text-start text-[#F5F5F5] font-axiforma">
                          {item.nameAl}
                        </h4>
                      </div>
                    )}
                    {item.descriptionAl && (
                      <p className="text-[12px] italic text-start sm:text-start text-[#F5F5F5] font-axiforma mt-1 leading-relaxed">
                        {item.descriptionAl}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex-shrink-0 min-w-[20%] text-right">
                  <span
                    className={`text-[25.61px] font-axiforma text-[#F5F5F5] rounded-lg ${
                      section.category === "Dining Options" && item.time
                        ? "font-normal"
                        : "font-semibold"
                    }`}
                  >
                    {item.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MenuSection;
