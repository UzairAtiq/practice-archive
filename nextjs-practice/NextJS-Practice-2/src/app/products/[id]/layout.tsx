const ProductLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col items-center justify-center">
      <div>
        <h1>Center</h1>
      </div>
      <div>{children}</div>
    </div>
  );
};

export default ProductLayout;
