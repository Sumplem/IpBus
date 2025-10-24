import {
    createContext,
    useContext,
    useState,
    Children,
    cloneElement,
} from "react";

const TabsContext = createContext({
    tabOpen: 0,
    setTabOpen: () => {},
});

function Tabs({ children, className }) {
    const [tabOpen, setTabOpen] = useState(0);

    let tabIndex = 0;
    let tabContentIndex = 0;
    let buttonElements = [];
    let contentElements = [];

    Children.forEach(children, (child) => {
        if (child.type === TabButton) {
            buttonElements.push(
                cloneElement(child, {
                    _index: tabIndex,
                    key: `tab-button-${tabIndex}`,
                    right: child.props.right ?? false,
                })
            );
            tabIndex++;
        } else if (child.type === TabContent) {
            contentElements.push(
                cloneElement(child, {
                    _index: tabContentIndex,
                    key: `tab-content-${tabContentIndex}`,
                })
            );
            tabContentIndex++;
        }
    });

    return (
        <TabsContext.Provider value={{ tabOpen, setTabOpen }}>
            <div className={`flex flex-col ${className}`}>
                <div className="flex flex-row justify-between">
                    <div className="flex flex-row">
                        {buttonElements.filter((e) => !e.props.right)}
                    </div>
                    <div className="flex flex-row">
                        {buttonElements.filter((e) => e.props.right)}
                    </div>
                </div>
                <div className="flex-1 border-2 border-black rounded-b-2xl overflow-hidden">
                    {contentElements}
                </div>
            </div>
        </TabsContext.Provider>
    );
}

// eslint-disable-next-line no-unused-vars
function TabButton({ _index, children, className = "", right = false }) {
    const { tabOpen, setTabOpen } = useContext(TabsContext);
    return (
        <div
            onClick={() => setTabOpen(_index)}
            className={`px-[10px] py-2 text-black rounded-t-xl border-t-2 border-x-2 hover:border-black cursor-pointer ${
                tabOpen === _index
                    ? "bg-black text-white border-black"
                    : "border-white"
            } ${className}`}
        >
            {children}
        </div>
    );
}

function TabContent({ _index, children, className }) {
    const { tabOpen } = useContext(TabsContext);
    return (
        <div
            className={`${tabOpen !== _index ? "hidden" : ""} w-full h-full ${
                className ?? ""
            }`}
        >
            {children}
        </div>
    );
}

Tabs.Button = TabButton;
Tabs.Content = TabContent;

export default Tabs;
