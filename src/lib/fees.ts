export function platformFee(amount:number) {
 const bps=Number(process.env.PLATFORM_FEE_BPS ?? 1000);
 if(!Number.isInteger(bps)||bps<0||bps>3000) throw new Error("Commission invalide (0 à 30%).");
 return Math.round(amount*bps/10000);
}
