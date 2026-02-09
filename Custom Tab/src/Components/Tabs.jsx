function Tabs({ tabsContent, onChange }) {
  return (
    <div className="wrapper">
      <div className="heading">
        {tabsContent.map((tabItem) => (
          <div key={tabItem.label}>
            <span className="label">{tabItem.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Tabs;
