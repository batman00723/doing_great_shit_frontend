export interface Customer {
  id: number;
  customer_name: string;
  industry: string;
  website?: string | null;
  status: string;
  email?: string | null;
  customer_image?: string | null;
}

/** Folder colours, in the order of the sticker colours on the tapes, so both match. */
const FOLDERS = [
  { front: "bg-[#e8a58b]", back: "bg-[#cf7f61]" },
  { front: "bg-manilla", back: "bg-[#e0c594]" },
  { front: "bg-oat-warm", back: "bg-[#c9bca6]" },
  { front: "bg-[#dcdbd7]", back: "bg-[#bfbdb8]" },
  { front: "bg-[#f2c7b1]", back: "bg-[#dda083]" },
];

export const folderFor = (customerId: number) => FOLDERS[customerId % FOLDERS.length];

export const webAddress = (site: string) => (/^https?:\/\//i.test(site) ? site : `https://${site}`);
export const bareAddress = (site: string) => site.replace(/^https?:\/\//i, "").replace(/\/$/, "");
