const orderFormUrl = "https://forms.gle/EuzW9u3TTHofTqpL9";

const products = [
  {
    name: "RCCGY OG Shirt",
    price: "Price ₱650",
    sizes: "S-XXL",
    description: "Everyday crew shirt for runs, meetups, and post-run hangs.",
    image: "https://res.cloudinary.com/di8bd6f96/image/upload/v1797999958/rccgy/merch/OG.png",
  }
];

function Merch() {
  return (
    <>
      <div className="min-h-screen w-full flex flex-col items-center bg-gray-800 text-white">
        {/* hero */}
        <div className="relative w-full overflow-hidden p-10 md:p-15">
          
          <img src="https://res.cloudinary.com/di8bd6f96/image/upload/v1778573747/rccgy/merch2_yn08pd.jpg" alt="Merch" className="absolute inset-0 h-full w-full object-cover object-[50%_85%]" />
          
          {/* dark overlay */}
          <div className="absolute inset-0 bg-black/40" />

          { /* content */ }
          <div className="relative h-full z-10 flex flex-col items-center justify-center text-center text-white">
            <h1 className="text-4xl font-bold font-mono">RCCGY MERCH</h1>
          </div>
        </div>

        <section className="w-full xl:w-4/5 px-8 md:px-16 lg:px-24 py-12 flex flex-col gap-8">
          <div className="flex flex-col gap-3 text-center md:text-left">
            <p className="text-sm font-semibold tracking-[0.3em] text-secondary uppercase">Official Shirts</p>
            <h2 className="text-3xl md:text-4xl font-bold font-mono">Rep The Crew</h2>
            <p className="text-white/80 max-w-3xl">
              Shop RCCGY shirts for training days, race days, and community runs. Place your order through our official Google Form.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {products.map((product) => (
                <article
                  key={product.name}
                  className="w-full max-w-sm bg-gray-900/60 backdrop-blur border border-white/5 rounded-xl overflow-hidden shadow-lg flex flex-col"
                >
                  <div className="relative h-72 overflow-hidden bg-gradient-to-br from-black/40 via-gray-800 to-black/40">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="absolute inset-0 h-full w-full object-contain p-6 transition duration-300 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <span className="absolute bottom-4 left-4 rounded-full bg-secondary px-3 py-1 text-sm font-bold text-black">
                      {product.price}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <div className="flex flex-col gap-2">
                      <h3 className="text-2xl font-semibold">{product.name}</h3>
                      <p className="text-white/80 text-sm">{product.description}</p>
                    </div>

                    <div className="mt-auto flex flex-col gap-3">
                      <div className="rounded-lg border border-white/10 bg-black/20 p-3">
                        <span className="text-xs uppercase tracking-[0.2em] text-white/50">Available sizes</span>
                        <p className="font-semibold">{product.sizes}</p>
                      </div>

                      <a
                        href={orderFormUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-lg bg-white px-4 py-2 font-semibold text-black transition duration-200 hover:scale-105 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        Order via Google Form
                      </a>
                    </div>
                  </div>
                </article>
              ))}
          </div>
        </section>
      </div>
    </>
  );
}

export default Merch;
