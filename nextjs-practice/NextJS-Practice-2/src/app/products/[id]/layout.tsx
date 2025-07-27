const ProductLayout = ({children} : {children: React.ReactNode;}) => {
  return ( <div className="flex items-center content-center">
<h1>This is the layout</h1>
    {children}</div> );
}
 
export default ProductLayout;