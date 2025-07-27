const ProductLayout = ({children} : {children: React.ReactNode;}) => {
  return ( <div>
    <div>
      <h1>This is the Fixed Element</h1>
    </div>
    {children}</div> );
}
 
export default ProductLayout;