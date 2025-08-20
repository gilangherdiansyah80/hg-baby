import UbahDataProduk from "../../../../../../modules/DataMaster/DataMasterProduk/UbahDataProduk";
export const dynamic = "force-dynamic";

const UbahProduk = ({ params }) => {
  return <UbahDataProduk params={params} />;
};

export default UbahProduk;
