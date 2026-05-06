import NestedChildComponent from './NestedChildComponent';

const ChildComponent = () => {
  return (
    <div className="child-component">
      <h3>Child Component (Middle Layer)</h3>
      <p>This component doesn't consume context directly</p>
      
      {/* Deeply nested child component */}
      <NestedChildComponent />
    </div>
  );
};

export default ChildComponent;
