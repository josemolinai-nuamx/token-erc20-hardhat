/**
 * =============================================================================
 * 02-metadata.js - Consultar Metadata del Token
 * =============================================================================
 * 
 * Este script demuestra cómo consultar la información básica (metadata) de un
 * token ERC20: name, symbol, decimals y totalSupply.
 * 
 * EJECUTAR:
 *   npx hardhat run scripts/02-metadata.js --network localhost
 * 
 * PRERREQUISITOS:
 *   1. Tener el nodo Hardhat ejecutándose: npx hardhat node
 *   2. Haber desplegado el contrato previamente (01-deploy.js o Ignition)
 * 
 * NOTA: Este script despliega automáticamente una instancia nueva si no se
 *       proporciona una dirección existente.
 * 
 * =============================================================================
 */

const hre = require("hardhat");

async function main() {
  console.log("╔═══════════════════════════════════════════════════════════════╗");
  console.log("║              CONSULTA DE METADATA - TOKEN ERC20               ║");
  console.log("╚═══════════════════════════════════════════════════════════════╝\n");

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 1: Obtener instancia del contrato
  // ─────────────────────────────────────────────────────────────────────────────
  // Opción A: Conectarse a contrato existente (preferido para desarrollo)
  // Opción B: Desplegar nuevo contrato para demostración
  
  let token;
  
  // Intentar leer dirección del deployment de Ignition
  try {
    const fs = require("fs");
    const deployedAddresses = JSON.parse(
      fs.readFileSync("./ignition/deployments/chain-31337/deployed_addresses.json", "utf8")
    );
    const contractAddress = deployedAddresses["TokenSimpleModule#TokenSimple"];
    
    console.log("📍 Conectando a contrato existente...");
    console.log(`   └─ Dirección: ${contractAddress}\n`);
    
    token = await hre.ethers.getContractAt("TokenSimple", contractAddress);
  } catch (error) {
    // Si no existe deployment previo, desplegamos uno nuevo
    console.log("⚠️  No se encontró deployment previo. Desplegando nuevo contrato...\n");
    
    const TokenSimple = await hre.ethers.getContractFactory("TokenSimple");
    token = await TokenSimple.deploy(1000000n);
    await token.waitForDeployment();
    
    console.log(`   └─ Nuevo contrato en: ${await token.getAddress()}\n`);
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 2: Consultar funciones de metadata
  // ─────────────────────────────────────────────────────────────────────────────
  // Estas son funciones "view" que no cuestan gas (lectura gratuita)
  
  console.log("🔍 Consultando metadata del token...\n");

  // name() - Nombre completo del token
  const name = await token.name();
  console.log("   📛 name()");
  console.log(`      └─ Resultado: "${name}"`);
  console.log("      └─ Descripción: Nombre legible del token\n");

  // symbol() - Símbolo corto del token (ticker)
  const symbol = await token.symbol();
  console.log("   🏷️  symbol()");
  console.log(`      └─ Resultado: "${symbol}"`);
  console.log("      └─ Descripción: Ticker del token (como BTC, ETH)\n");

  // decimals() - Cantidad de decimales
  const decimals = await token.decimals();
  console.log("   🔢 decimals()");
  console.log(`      └─ Resultado: ${decimals}`);
  console.log("      └─ Descripción: Divisibilidad del token");
  console.log(`      └─ Nota: 1 ${symbol} = 10^${decimals} unidades mínimas\n`);

  // totalSupply() - Supply total de tokens
  const totalSupply = await token.totalSupply();
  console.log("   💰 totalSupply()");
  console.log(`      └─ Resultado (raw): ${totalSupply.toString()}`);
  console.log(`      └─ Resultado (formatted): ${hre.ethers.formatUnits(totalSupply, decimals)} ${symbol}`);
  console.log("      └─ Descripción: Cantidad total de tokens en existencia\n");

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 3: Resumen de la información
  // ─────────────────────────────────────────────────────────────────────────────
  
  console.log("╔═══════════════════════════════════════════════════════════════╗");
  console.log("║                    RESUMEN DE METADATA                        ║");
  console.log("╠═══════════════════════════════════════════════════════════════╣");
  console.log(`║  Token:    ${name} (${symbol})`.padEnd(62) + "║");
  console.log(`║  Supply:   ${hre.ethers.formatUnits(totalSupply, decimals)} ${symbol}`.padEnd(62) + "║");
  console.log(`║  Decimales: ${decimals} (precisión: 0.${"0".repeat(Number(decimals) - 1)}1 ${symbol})`.padEnd(62) + "║");
  console.log("╚═══════════════════════════════════════════════════════════════╝\n");

  // ─────────────────────────────────────────────────────────────────────────────
  // CONCEPTOS EDUCATIVOS
  // ─────────────────────────────────────────────────────────────────────────────
  console.log("📚 CONCEPTOS IMPORTANTES:");
  console.log("   ┌─────────────────────────────────────────────────────────────┐");
  console.log("   │ • Los decimales en ERC20 funcionan similar a los centavos  │");
  console.log("   │   en dinero fiat. 18 decimales es el estándar de Ethereum. │");
  console.log("   │                                                             │");
  console.log("   │ • totalSupply() devuelve el número en unidades mínimas.    │");
  console.log("   │   Para obtener el valor \"humano\", dividimos por 10^18.     │");
  console.log("   │                                                             │");
  console.log("   │ • Estas funciones son \"view\", es decir, solo leen datos    │");
  console.log("   │   y NO requieren gas (son gratuitas).                       │");
  console.log("   └─────────────────────────────────────────────────────────────┘\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error:", error);
    process.exit(1);
  });
