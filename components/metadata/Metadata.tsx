import Head from "next/head";

interface MetadataProps {
  title: string;
  description: string;
}

const Metadata = ({ title, description }: MetadataProps) => {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      
      {/* I changed the favicon to a Currency Exchange emoji (💱).
         I'm using an SVG data URI so we don't need to upload a physical image file. 
      */}
      <link 
        rel="icon" 
        href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>💱</text></svg>" 
      />
    </Head>
  );
};

export default Metadata;