import React from 'react';
const AuthCheck = (Component) => {
  const styles = {
    backgroundColor : '#242424' ,
    color : '#646cff'
  }
  return (props) => {
    return<div style={styles}><Component {...props}/></div>

  };
}
 
export default AuthCheck;