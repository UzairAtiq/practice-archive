const ProductLayout = ({children} : {children: React.ReactNode;}) => {
  return ( <div>
    <div className="flex items-center content-center">
      <h1>This is the Fixed Element</h1>
    </div>
    {children}</div> );
}
 
export default ProductLayout;