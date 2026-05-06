import { useContext } from 'react';
import { UserContext } from '../UserContext';
import ChildComponent from './ChildComponent';

const ParentComponent = () => {
  const { user } = useContext(UserContext);

  return (
    <div className="parent-component">
      <h2>Parent Component</h2>
      <p>Current User: {user.name}</p>
      <p>Theme: {user.theme}</p>
      
      {/* Nested child component */}
      <ChildComponent />
    </div>
  );
};

export default ParentComponent;
