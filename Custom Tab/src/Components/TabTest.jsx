import Tabs from "./Tabs";
function TabTest() {
  const Tabs = [
    {label:"Tab1",
    content : <div>This is content for tab 1</div>},
    {label:"Tab2",
    content : <div>This is content for tab 2</div>},
    {label:"Tab3",
    content : <div>This is content for tab 3</div>},

  ]
  return (
    <>
      <Tabs tabsContent={}/>
    </>
  );
}
export default TabTest;
