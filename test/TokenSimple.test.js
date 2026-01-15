const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("TokenSimple", function () {
  let tokenSimple;
  let owner;
  let addr1;
  let addr2;
  const INITIAL_SUPPLY = 1000000n; // 1,000,000 EDU sin decimales

  before(async function () {
    // Obtener signers (cuentas)
    [owner, addr1, addr2] = await ethers.getSigners();

    // Desplegar contrato
    const TokenSimple = await ethers.getContractFactory("TokenSimple");
    tokenSimple = await TokenSimple.deploy(INITIAL_SUPPLY);
    await tokenSimple.waitForDeployment();
  });

  // ==================== Tests de Metadata ====================
  describe("Metadata", function () {
    it("Debe tener nombre correcto", async function () {
      expect(await tokenSimple.name()).to.equal("Educativo Token");
    });

    it("Debe tener símbolo correcto", async function () {
      expect(await tokenSimple.symbol()).to.equal("EDU");
    });

    it("Debe tener 18 decimales", async function () {
      expect(await tokenSimple.decimals()).to.equal(18);
    });

    it("Debe tener supply total correcto", async function () {
      const expectedSupply = INITIAL_SUPPLY * 10n ** 18n;
      expect(await tokenSimple.totalSupply()).to.equal(expectedSupply);
    });
  });

  // ==================== Tests de Balance ====================
  describe("Balance", function () {
    it("Owner debe tener todo el supply inicial", async function () {
      const expectedBalance = INITIAL_SUPPLY * 10n ** 18n;
      expect(await tokenSimple.balanceOf(owner.address)).to.equal(
        expectedBalance
      );
    });

    it("Dirección nueva debe tener balance 0", async function () {
      expect(await tokenSimple.balanceOf(addr1.address)).to.equal(0);
    });
  });

  // ==================== Tests de Transfer ====================
  describe("Transfer", function () {
    it("Debe transferir tokens correctamente", async function () {
      const transferAmount = 100n * 10n ** 18n; // 100 EDU

      // Ejecutar transferencia
      await expect(
        tokenSimple.transfer(addr1.address, transferAmount)
      ).to.emit(tokenSimple, "Transfer");

      // Verificar balances
      expect(await tokenSimple.balanceOf(owner.address)).to.equal(
        INITIAL_SUPPLY * 10n ** 18n - transferAmount
      );
      expect(await tokenSimple.balanceOf(addr1.address)).to.equal(
        transferAmount
      );
    });

    it("Debe fallar si se intenta transferir a zero address", async function () {
      const transferAmount = 100n * 10n ** 18n;
      await expect(
        tokenSimple.transfer(ethers.ZeroAddress, transferAmount)
      ).to.be.revertedWith("EDU: transfer to zero address");
    });

    it("Debe fallar si no hay suficiente balance", async function () {
      const transferAmount = 10n ** 30n; // Mucho más del supply
      await expect(
        tokenSimple.connect(addr1).transfer(addr2.address, transferAmount)
      ).to.be.revertedWith("EDU: insufficient balance");
    });
  });

  // ==================== Tests de Approve ====================
  describe("Approve", function () {
    it("Debe aprobar tokens correctamente", async function () {
      const approveAmount = 500n * 10n ** 18n; // 500 EDU

      await expect(
        tokenSimple.approve(addr1.address, approveAmount)
      ).to.emit(tokenSimple, "Approval");

      expect(await tokenSimple.allowance(owner.address, addr1.address)).to.equal(
        approveAmount
      );
    });

    it("Debe fallar si se aprueba a zero address", async function () {
      const approveAmount = 100n * 10n ** 18n;
      await expect(
        tokenSimple.approve(ethers.ZeroAddress, approveAmount)
      ).to.be.revertedWith("EDU: approve to zero address");
    });
  });

  // ==================== Tests de TransferFrom ====================
  describe("TransferFrom", function () {
    beforeEach(async function () {
      // Owner aprueba a addr1 para gastar 1000 EDU
      const approveAmount = 1000n * 10n ** 18n;
      await tokenSimple.approve(addr1.address, approveAmount);
    });

    it("Debe hacer transferFrom correctamente", async function () {
      const transferAmount = 300n * 10n ** 18n; // 300 EDU

      await expect(
        tokenSimple
          .connect(addr1)
          .transferFrom(owner.address, addr2.address, transferAmount)
      ).to.emit(tokenSimple, "Transfer");

      // Verificar balances
      expect(await tokenSimple.balanceOf(owner.address)).to.be.lessThan(
        INITIAL_SUPPLY * 10n ** 18n
      );
      expect(await tokenSimple.balanceOf(addr2.address)).to.equal(
        transferAmount
      );

      // Verificar que se dedujo del allowance
      expect(
        await tokenSimple.allowance(owner.address, addr1.address)
      ).to.equal(700n * 10n ** 18n); // 1000 - 300
    });

    it("Debe fallar si no hay allowance suficiente", async function () {
      const transferAmount = 2000n * 10n ** 18n; // Más de lo aprobado
      await expect(
        tokenSimple
          .connect(addr1)
          .transferFrom(owner.address, addr2.address, transferAmount)
      ).to.be.revertedWith("EDU: insufficient allowance");
    });

    it("Debe fallar si no hay balance suficiente", async function () {
      // Owner aprueba a addr1 para transferir desde owner, pero addr1 intenta transferir más de lo que owner tiene
      const approvalAmount = INITIAL_SUPPLY * 10n ** 18n + 1000n * 10n ** 18n;  // Más que el supply total
      await tokenSimple.approve(addr1.address, approvalAmount);

      // Ahora addr1 intenta transferir más de lo que owner (el sender) tiene
      await expect(
        tokenSimple
          .connect(addr1)
          .transferFrom(owner.address, addr2.address, approvalAmount)
      ).to.be.revertedWith("EDU: insufficient balance");
    });

    it("Debe fallar si se transfiere desde zero address", async function () {
      const transferAmount = 100n * 10n ** 18n;
      await expect(
        tokenSimple
          .connect(addr1)
          .transferFrom(ethers.ZeroAddress, addr2.address, transferAmount)
      ).to.be.revertedWith("EDU: transfer from zero address");
    });

    it("Debe fallar si se transfiere a zero address", async function () {
      const transferAmount = 100n * 10n ** 18n;
      await expect(
        tokenSimple
          .connect(addr1)
          .transferFrom(owner.address, ethers.ZeroAddress, transferAmount)
      ).to.be.revertedWith("EDU: transfer to zero address");
    });
  });

  // ==================== Tests de IncreaseAllowance ====================
  describe("IncreaseAllowance", function () {
    it("Debe incrementar allowance correctamente", async function () {
      const initialAmount = 500n * 10n ** 18n;
      const addedAmount = 200n * 10n ** 18n;

      await tokenSimple.approve(addr1.address, initialAmount);
      await expect(
        tokenSimple.increaseAllowance(addr1.address, addedAmount)
      ).to.emit(tokenSimple, "Approval");

      expect(await tokenSimple.allowance(owner.address, addr1.address)).to.equal(
        initialAmount + addedAmount
      );
    });

    it("Debe fallar si se incrementa a zero address", async function () {
      const addedAmount = 100n * 10n ** 18n;
      await expect(
        tokenSimple.increaseAllowance(ethers.ZeroAddress, addedAmount)
      ).to.be.revertedWith("EDU: approve to zero address");
    });
  });

  // ==================== Tests de DecreaseAllowance ====================
  describe("DecreaseAllowance", function () {
    beforeEach(async function () {
      const initialAmount = 500n * 10n ** 18n;
      await tokenSimple.approve(addr1.address, initialAmount);
    });

    it("Debe decrementar allowance correctamente", async function () {
      const subtractedAmount = 200n * 10n ** 18n;

      await expect(
        tokenSimple.decreaseAllowance(addr1.address, subtractedAmount)
      ).to.emit(tokenSimple, "Approval");

      expect(await tokenSimple.allowance(owner.address, addr1.address)).to.equal(
        300n * 10n ** 18n
      );
    });

    it("Debe fallar si se decrementa más de lo aprobado", async function () {
      const subtractedAmount = 1000n * 10n ** 18n; // Más que el allowance
      await expect(
        tokenSimple.decreaseAllowance(addr1.address, subtractedAmount)
      ).to.be.revertedWith("EDU: decreased allowance below zero");
    });

    it("Debe fallar si se decrementa a zero address", async function () {
      const subtractedAmount = 100n * 10n ** 18n;
      await expect(
        tokenSimple.decreaseAllowance(ethers.ZeroAddress, subtractedAmount)
      ).to.be.revertedWith("EDU: approve to zero address");
    });
  });
});
