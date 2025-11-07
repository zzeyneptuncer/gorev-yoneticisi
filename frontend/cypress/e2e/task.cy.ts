// cypress/e2e/tasks.cy.ts
// ... (ilk 'describe' bloğunun içinde)

  // 1. Test (READ) - Zaten YEŞİL
  it('Kullanıcı ana sayfada görevleri görmelidir (KIRMIZI)', () => {
    // ... (bu testin içeriği aynı kalıyor)
  });

  // 2. Test (CREATE) - YENİ
  it('Kullanıcı yeni bir görev oluşturabilmelidir (KIRMIZI TEST)', () => {
    cy.visit('http://localhost:3000');

    const yeniGorev = "Yeni Cypress Görevi";

    // 1. Formu bul ve doldur
    // (Bu elementler henüz olmadığı için test %100 BAŞARISIZ olacak)
    cy.get('[data-testid="new-task-input"]').type(yeniGorev);
    
    // 2. Butona tıkla
    cy.get('[data-testid="add-task-button"]').click();

    // 3. Yeni görevin listede göründüğünü kontrol et
    // (Hem 'task-item' hem de 'yeniGorev' metnini içermeli)
    cy.get('[data-testid="task-item"]').contains(yeniGorev).should('exist');
  });