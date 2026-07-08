const Product = async ({ params }: {params : {id : string}}) => {
  const {id} = await params;
  return ( <div>
    This is the {id};
  </div> );
}
 
export default Product;