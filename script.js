/* =====================================================
   KEROPPI STORE
   SCRIPT.JS — PARTE 1/3
===================================================== */


/* =====================================================
   NAVEGAÇÃO
===================================================== */

function mostrarSecao(secao) {

    const elemento =
        document.getElementById(secao);

    if (!elemento) return;

    elemento.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    history.replaceState(
        null,
        "",
        "#" + secao
    );
}


function mostrarPagina(pagina) {

    mostrarSecao(pagina);

}


/* =====================================================
   LOGIN / CADASTRO — MODAIS
===================================================== */

function abrirLogin() {

    fecharModais();

    const modal =
        document.getElementById("loginModal");

    if (modal) {

        modal.classList.add("show");

    }

}


function abrirCadastro() {

    fecharModais();

    const modal =
        document.getElementById("cadastroModal");

    if (modal) {

        modal.classList.add("show");

    }

}


function fecharModais() {

    const login =
        document.getElementById("loginModal");

    const cadastro =
        document.getElementById("cadastroModal");


    if (login) {

        login.classList.remove("show");

    }


    if (cadastro) {

        cadastro.classList.remove("show");

    }

}


/* =====================================================
   FECHAR MODAIS CLICANDO FORA
===================================================== */

document.addEventListener(
    "click",
    function(event) {

        if (
            event.target.classList.contains("modal")
        ) {

            event.target.classList.remove("show");

        }

    }
);


/* =====================================================
   MENSAGENS
===================================================== */

function mostrarMensagem(
    elemento,
    texto,
    tipo
) {

    if (!elemento) return;

    elemento.textContent = texto;

    elemento.className =
        "message " + tipo;

}


/* =====================================================
   CADASTRO
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        const registerForm =
            document.getElementById(
                "registerForm"
            );


        if (!registerForm) return;


        registerForm.addEventListener(
            "submit",
            function(event) {

                event.preventDefault();


                const name =
                    document
                        .getElementById(
                            "registerName"
                        )
                        ?.value
                        .trim();


                const username =
                    document
                        .getElementById(
                            "registerUsername"
                        )
                        ?.value
                        .trim();


                const email =
                    document
                        .getElementById(
                            "registerEmail"
                        )
                        ?.value
                        .trim();


                const password =
                    document
                        .getElementById(
                            "registerPassword"
                        )
                        ?.value;


                const confirmPassword =
                    document
                        .getElementById(
                            "confirmPassword"
                        )
                        ?.value;


                const message =
                    document.getElementById(
                        "registerMessage"
                    );


                if (
                    !name ||
                    !username ||
                    !email ||
                    !password ||
                    !confirmPassword
                ) {

                    mostrarMensagem(
                        message,
                        "Preencha todos os campos.",
                        "error"
                    );

                    return;

                }


                if (!email.includes("@")) {

                    mostrarMensagem(
                        message,
                        "Digite um e-mail válido.",
                        "error"
                    );

                    return;

                }


                if (password.length < 6) {

                    mostrarMensagem(
                        message,
                        "A senha precisa ter pelo menos 6 caracteres.",
                        "error"
                    );

                    return;

                }


                if (
                    password !==
                    confirmPassword
                ) {

                    mostrarMensagem(
                        message,
                        "As senhas não coincidem.",
                        "error"
                    );

                    return;

                }


                const contaExistente =
                    localStorage.getItem(
                        "keroppiAccount"
                    );


                if (contaExistente) {

                    try {

                        const conta =
                            JSON.parse(
                                contaExistente
                            );


                        if (
                            conta.email &&
                            conta.email.toLowerCase() ===
                            email.toLowerCase()
                        ) {

                            mostrarMensagem(
                                message,
                                "Este e-mail já possui uma conta.",
                                "error"
                            );

                            return;

                        }

                    } catch {

                        console.log(
                            "Conta salva inválida."
                        );

                    }

                }


                const novaConta = {

                    name: name,

                    username: username,

                    email: email,

                    password: password

                };


                localStorage.setItem(
                    "keroppiAccount",
                    JSON.stringify(
                        novaConta
                    )
                );


                localStorage.setItem(
                    "keroppiLogged",
                    "true"
                );


                mostrarMensagem(
                    message,
                    "Conta criada com sucesso! 💚",
                    "success"
                );


                registerForm.reset();


                setTimeout(
                    function() {

                        window.location.href =
                            "home.html";

                    },
                    1000
                );

            }
        );

    }
);


/* =====================================================
   LOGIN
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        const loginForm =
            document.getElementById(
                "loginForm"
            );


        if (!loginForm) return;


        loginForm.addEventListener(
            "submit",
            function(event) {

                event.preventDefault();


                const email =
                    document
                        .getElementById(
                            "loginEmail"
                        )
                        ?.value
                        .trim();


                const password =
                    document
                        .getElementById(
                            "loginPassword"
                        )
                        ?.value;


                const message =
                    document.getElementById(
                        "loginMessage"
                    );


                const contaSalva =
                    localStorage.getItem(
                        "keroppiAccount"
                    );


                if (!contaSalva) {

                    mostrarMensagem(
                        message,
                        "Você ainda não possui uma conta. Cadastre-se primeiro!",
                        "error"
                    );

                    return;

                }


                let conta;


                try {

                    conta =
                        JSON.parse(
                            contaSalva
                        );

                } catch {

                    mostrarMensagem(
                        message,
                        "Não foi possível carregar sua conta.",
                        "error"
                    );

                    return;

                }


                if (
                    !conta.email ||
                    email.toLowerCase() !==
                    conta.email.toLowerCase()
                ) {

                    mostrarMensagem(
                        message,
                        "E-mail incorreto.",
                        "error"
                    );

                    return;

                }


                if (
                    password !==
                    conta.password
                ) {

                    mostrarMensagem(
                        message,
                        "Senha incorreta.",
                        "error"
                    );

                    return;

                }


                localStorage.setItem(
                    "keroppiLogged",
                    "true"
                );


                mostrarMensagem(
                    message,
                    "Login realizado! 💚",
                    "success"
                );


                setTimeout(
                    function() {

                        window.location.href =
                            "home.html";

                    },
                    700
                );

            }
        );

    }
);


/* =====================================================
   VERIFICAR LOGIN NA HOME
===================================================== */

function verificarLoginHome() {

    const caminho =
        window.location.pathname;


    if (
        !caminho.endsWith(
            "home.html"
        )
    ) {

        return;

    }


    const contaSalva =
        localStorage.getItem(
            "keroppiAccount"
        );


    const logado =
        localStorage.getItem(
            "keroppiLogged"
        );


    if (
        !contaSalva ||
        logado !== "true"
    ) {

        window.location.href =
            "index.html";

        return;

    }


    try {

        const conta =
            JSON.parse(
                contaSalva
            );


        const userName =
            document.getElementById(
                "userName"
            );


        if (
            userName &&
            conta.name
        ) {

            userName.textContent =
                "Olá, " +
                conta.name +
                " 💚";

        }

    } catch {

        console.log(
            "Erro ao carregar usuário."
        );

    }

}


/* =====================================================
   SAIR DA CONTA
===================================================== */

function sairDaConta() {

    const confirmar =
        confirm(
            "🐸 Tem certeza que deseja sair da sua conta?"
        );


    if (!confirmar) return;


    localStorage.removeItem(
        "keroppiLogged"
    );


    window.location.href =
        "index.html";

}


/* =====================================================
   CARRINHO — PEGAR DADOS
===================================================== */

function obterCarrinho() {

    const salvo =
        localStorage.getItem(
            "keroppiCarrinho"
        );


    if (!salvo) {

        return [];

    }


    try {

        const carrinho =
            JSON.parse(
                salvo
            );


        if (
            Array.isArray(
                carrinho
            )
        ) {

            return carrinho;

        }


        return [];

    } catch {

        return [];

    }

}


/* =====================================================
   CARRINHO — SALVAR
===================================================== */

function salvarCarrinho(
    carrinho
) {

    localStorage.setItem(
        "keroppiCarrinho",
        JSON.stringify(
            carrinho
        )
    );

}


/* =====================================================
   ADICIONAR PEDIDO
===================================================== */

function adicionarPedido(
    nome,
    preco
) {

    const carrinho =
        obterCarrinho();


    const produtoExistente =
        carrinho.find(
            function(item) {

                return (
                    item.produto ===
                    nome
                );

            }
        );


    if (produtoExistente) {

        produtoExistente.quantidade += 1;

    } else {

        carrinho.push({

            id:
                Date.now() +
                Math.random(),

            produto:
                nome,

            preco:
                Number(preco),

            quantidade:
                1

        });

    }


    salvarCarrinho(
        carrinho
    );


    atualizarPedidos();


    alert(
        "🛍️ " +
        nome +
        " foi adicionado aos seus pedidos! 💚"
    );


    mostrarSecao(
        "pedidos"
    );

}


/* =====================================================
   AUMENTAR QUANTIDADE
===================================================== */

function aumentarQuantidade(
    id
) {

    const carrinho =
        obterCarrinho();


    const produto =
        carrinho.find(
            function(item) {

                return item.id === id;

            }
        );


    if (!produto) return;


    produto.quantidade += 1;


    salvarCarrinho(
        carrinho
    );


    atualizarPedidos();

}


/* =====================================================
   DIMINUIR QUANTIDADE
===================================================== */

function diminuirQuantidade(
    id
) {

    const carrinho =
        obterCarrinho();


    const produto =
        carrinho.find(
            function(item) {

                return item.id === id;

            }
        );


    if (!produto) return;


    produto.quantidade -= 1;


    if (
        produto.quantidade <= 0
    ) {

        const indice =
            carrinho.findIndex(
                function(item) {

                    return item.id === id;

                }
            );


        if (indice !== -1) {

            carrinho.splice(
                indice,
                1
            );

        }

    }


    salvarCarrinho(
        carrinho
    );


    atualizarPedidos();

}


/* =====================================================
   REMOVER PEDIDO
===================================================== */

function removerPedido(
    id
) {

    let carrinho =
        obterCarrinho();


    const produto =
        carrinho.find(
            function(item) {

                return item.id === id;

            }
        );


    if (!produto) return;


    const confirmar =
        confirm(
            "🗑️ Remover " +
            produto.produto +
            " dos seus pedidos?"
        );


    if (!confirmar) return;


    carrinho =
        carrinho.filter(
            function(item) {

                return item.id !== id;

            }
        );


    salvarCarrinho(
        carrinho
    );


    atualizarPedidos();

}


/* =====================================================
   CALCULAR VALORES
===================================================== */

function calcularCarrinho() {

    const carrinho =
        obterCarrinho();


    let subtotal = 0;


    carrinho.forEach(
        function(item) {

            subtotal +=
                Number(item.preco) *
                Number(item.quantidade);

        }
    );


    let desconto = 0;


    if (
        subtotal > 4
    ) {

        desconto =
            subtotal * 0.10;

    }


    const total =
        subtotal -
        desconto;


    return {

        subtotal:
            subtotal,

        desconto:
            desconto,

        total:
            total

    };

}


/* =====================================================
   FORMATAR VALOR EM REAL
===================================================== */

function formatarReal(
    valor
) {

    return Number(
        valor
    )
        .toFixed(2)
        .replace(
            ".",
            ","
        );

}


/* =====================================================
   FIM DA PARTE 1/3
===================================================== */
/* =====================================================
   KEROPPI STORE
   SCRIPT.JS — PARTE 2/3
===================================================== */


/* =====================================================
   ATUALIZAR "MEUS PEDIDOS"
===================================================== */

function atualizarPedidos() {

    const container =
        document.getElementById(
            "meus-pedidos"
        );


    if (!container) return;


    const carrinho =
        obterCarrinho();


    /* =========================
       CARRINHO VAZIO
    ========================= */

    if (
        carrinho.length === 0
    ) {

        container.innerHTML = `

            <div class="empty-box">

                <div>
                    📦
                </div>

                <h3>
                    Nenhum pedido ainda
                </h3>

                <p>
                    Quando você adicionar um produto,
                    ele aparecerá aqui.
                </p>

                <button
                    type="button"
                    class="btn-primary"
                    onclick="mostrarSecao('catalogo')">

                    🛍️ Ver produtos

                </button>

            </div>

        `;

        return;

    }


    /* =========================
       VALORES DO CARRINHO
    ========================= */

    const valores =
        calcularCarrinho();


    container.innerHTML = "";


    /* =========================
       PRODUTOS
    ========================= */

    carrinho.forEach(
        function(item) {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "order-card";


            const totalProduto =
                Number(item.preco) *
                Number(item.quantidade);


            card.innerHTML = `

                <div class="order-info">

                    <div class="order-icon">
                        🛍️
                    </div>


                    <div>

                        <h3>
                            ${item.produto}
                        </h3>


                        <p>
                            R$ ${formatarReal(item.preco)}
                            por unidade
                        </p>


                        <div class="quantity-controls">

                            <button
                                type="button"
                                onclick="diminuirQuantidade(${item.id})">

                                −

                            </button>


                            <strong>
                                ${item.quantidade}
                            </strong>


                            <button
                                type="button"
                                onclick="aumentarQuantidade(${item.id})">

                                +

                            </button>

                        </div>

                    </div>

                </div>


                <div class="order-price">

                    <strong>
                        R$ ${formatarReal(totalProduto)}
                    </strong>


                    <button
                        type="button"
                        class="remove-order"
                        onclick="removerPedido(${item.id})">

                        🗑️ Remover

                    </button>

                </div>

            `;


            container.appendChild(
                card
            );

        }
    );


    /* =========================
       RESUMO DO PEDIDO
    ========================= */

    const resumo =
        document.createElement(
            "div"
        );


    resumo.className =
        "cart-summary";


    let descontoHTML = "";


    if (
        valores.desconto > 0
    ) {

        descontoHTML = `

            <div class="summary-line discount">

                <span>
                    🔥 Desconto 10%
                </span>

                <strong>
                    - R$ ${formatarReal(
                        valores.desconto
                    )}
                </strong>

            </div>

        `;

    }


    resumo.innerHTML = `

        <div class="summary-line">

            <span>
                Subtotal
            </span>

            <strong>
                R$ ${formatarReal(
                    valores.subtotal
                )}
            </strong>

        </div>


        ${descontoHTML}


        <div class="summary-total">

            <span>
                Total
            </span>

            <strong>
                R$ ${formatarReal(
                    valores.total
                )}
            </strong>

        </div>


        <button
            type="button"
            class="btn-primary full"
            onclick="pagarPedido()">

            💳 Pagar pedido

        </button>

    `;


    container.appendChild(
        resumo
    );

}


/* =====================================================
   PAGAMENTO PIX
===================================================== */

function pagarPedido() {

    const carrinho =
        obterCarrinho();


    if (
        carrinho.length === 0
    ) {

        alert(
            "🛒 Seu carrinho está vazio!"
        );

        return;

    }


    const valores =
        calcularCarrinho();


    const pixTotal =
        document.getElementById(
            "pixTotal"
        );


    if (pixTotal) {

        pixTotal.textContent =
            "R$ " +
            formatarReal(
                valores.total
            );

    }


    const modal =
        document.getElementById(
            "pixModal"
        );


    if (modal) {

        modal.classList.add(
            "show"
        );

    }

}


/* =====================================================
   FECHAR MODAL PIX
===================================================== */

function fecharPixModal() {

    const modal =
        document.getElementById(
            "pixModal"
        );


    if (modal) {

        modal.classList.remove(
            "show"
        );

    }

}


/* =====================================================
   COPIAR CHAVE PIX
===================================================== */

function copiarPix() {

    const campo =
        document.getElementById(
            "pixKey"
        );


    const mensagem =
        document.getElementById(
            "pixCopyMessage"
        );


    if (!campo) return;


    const chave =
        campo.value;


    function mostrarSucesso() {

        if (mensagem) {

            mensagem.textContent =
                "✅ Chave Pix copiada!";

            mensagem.className =
                "pix-copy-message success";

        }

    }


    /* =========================
       MÉTODO MODERNO
    ========================= */

    if (
        navigator.clipboard &&
        window.isSecureContext
    ) {

        navigator.clipboard
            .writeText(chave)
            .then(
                mostrarSucesso
            )
            .catch(
                function() {

                    campo.select();

                    document.execCommand(
                        "copy"
                    );

                    mostrarSucesso();

                }
            );

        return;

    }


    /* =========================
       MÉTODO ALTERNATIVO
    ========================= */

    campo.select();

    campo.setSelectionRange(
        0,
        campo.value.length
    );


    document.execCommand(
        "copy"
    );


    mostrarSucesso();

}


/* =====================================================
   CONFIRMAR PAGAMENTO
===================================================== */

function confirmarPagamento() {

    const carrinho =
        obterCarrinho();


    if (
        carrinho.length === 0
    ) {

        fecharPixModal();


        alert(
            "🛒 Você não possui nenhum pedido."
        );


        return;

    }


    alert(
        "💚 Pagamento registrado!\n\n" +
        "Agora envie o comprovante para nossa equipe."
    );


    fecharPixModal();

}


/* =====================================================
   ATENDIMENTO — ABRIR MODAL
===================================================== */

function abrirAtendimento() {

    const modal =
        document.getElementById(
            "atendimentoModal"
        );


    if (!modal) {

        alert(
            "❌ O painel de atendimento não foi encontrado."
        );

        return;

    }


    modal.classList.add(
        "show"
    );

}


/* =====================================================
   ATENDIMENTO — FECHAR MODAL
===================================================== */

function fecharAtendimento() {

    const modal =
        document.getElementById(
            "atendimentoModal"
        );


    if (modal) {

        modal.classList.remove(
            "show"
        );

    }

}


/* =====================================================
   ATENDIMENTO — ENVIAR PELO GMAIL
===================================================== */

function enviarAtendimento(
    event
) {

    event.preventDefault();


    const nome =
        document
            .getElementById(
                "atendimentoNome"
            )
            ?.value
            .trim();


    const email =
        document
            .getElementById(
                "atendimentoEmail"
            )
            ?.value
            .trim();


    const assunto =
        document
            .getElementById(
                "atendimentoAssunto"
            )
            ?.value
            .trim();


    const mensagem =
        document
            .getElementById(
                "atendimentoMensagem"
            )
            ?.value
            .trim();


    /* =========================
       VALIDAR CAMPOS
    ========================= */

    if (
        !nome ||
        !email ||
        !assunto ||
        !mensagem
    ) {

        alert(
            "🐸 Preencha todos os campos antes de enviar!"
        );


        return;

    }


    /* =========================
       E-MAIL DA LOJA
    ========================= */

    const destinatario =
        "wolfstore.digital.br@gmail.com";


    const assuntoFinal =
        "Atendimento Keroppi Store - " +
        assunto;


    /* =========================
       CORPO DO E-MAIL
    ========================= */

    const corpo =
        "Olá, Keroppi Store!%0D%0A%0D%0A" +

        "Nome: " +
        encodeURIComponent(
            nome
        ) +

        "%0D%0A" +

        "E-mail: " +
        encodeURIComponent(
            email
        ) +

        "%0D%0A%0D%0A" +

        "Mensagem:%0D%0A" +

        encodeURIComponent(
            mensagem
        );


    /* =========================
       ABRIR GMAIL
    ========================= */

    const gmailUrl =
        "https://mail.google.com/mail/?view=cm" +

        "&fs=1" +

        "&to=" +
        encodeURIComponent(
            destinatario
        ) +

        "&su=" +
        encodeURIComponent(
            assuntoFinal
        ) +

        "&body=" +
        corpo;


    window.open(
        gmailUrl,
        "_blank"
    );


    /* =========================
       LIMPAR FORMULÁRIO
    ========================= */

    const formulario =
        document.getElementById(
            "atendimentoForm"
        );


    if (formulario) {

        formulario.reset();

    }


    fecharAtendimento();

}


/* =====================================================
   FECHAR ATENDIMENTO CLICANDO FORA
===================================================== */

document.addEventListener(
    "click",
    function(event) {

        const modal =
            document.getElementById(
                "atendimentoModal"
            );


        if (
            modal &&
            event.target === modal
        ) {

            fecharAtendimento();

        }

    }
);


/* =====================================================
   FIM DA PARTE 2/3
===================================================== */
/* =========================
   CÁLCULO DO CARRINHO
========================= */

function calcularCarrinho() {

    const carrinho = obterCarrinho();

    let subtotal = 0;

    carrinho.forEach(function(item) {

        subtotal +=
            Number(item.preco) *
            Number(item.quantidade);

    });

    let desconto = 0;

    if (subtotal > 4) {

        desconto = subtotal * 0.10;

    }

    const total = subtotal - desconto;

    return {
        subtotal: subtotal,
        desconto: desconto,
        total: total
    };

}


/* =========================
   FORMATAR REAL
========================= */

function formatarReal(valor) {

    return Number(valor)
        .toFixed(2)
        .replace(".", ",");

}


/* =========================
   ATUALIZAR PEDIDOS
========================= */

function atualizarPedidos() {

    const container =
        document.getElementById("meus-pedidos");

    if (!container) return;

    const carrinho =
        obterCarrinho();

    if (carrinho.length === 0) {

        container.innerHTML = `

            <div class="empty-box">

                <div>📦</div>

                <h3>
                    Nenhum pedido ainda
                </h3>

                <p>
                    Quando você adicionar um produto,
                    ele aparecerá aqui.
                </p>

                <button
                    type="button"
                    class="btn-primary"
                    onclick="mostrarSecao('catalogo')">

                    🛍️ Ver produtos

                </button>

            </div>

        `;

        return;
    }

    const valores =
        calcularCarrinho();

    container.innerHTML = "";

    carrinho.forEach(function(item) {

        const card =
            document.createElement("div");

        card.className =
            "order-card";

        const totalProduto =
            Number(item.preco) *
            Number(item.quantidade);

        card.innerHTML = `

            <div class="order-info">

                <div class="order-icon">
                    🛍️
                </div>

                <div>

                    <h3>
                        ${item.produto}
                    </h3>

                    <p>
                        R$ ${formatarReal(item.preco)}
                        por unidade
                    </p>

                    <div class="quantity-controls">

                        <button
                            type="button"
                            onclick="diminuirQuantidade(${item.id})">

                            −

                        </button>

                        <strong>
                            ${item.quantidade}
                        </strong>

                        <button
                            type="button"
                            onclick="aumentarQuantidade(${item.id})">

                            +

                        </button>

                    </div>

                </div>

            </div>

            <div class="order-price">

                <strong>
                    R$ ${formatarReal(totalProduto)}
                </strong>

                <button
                    type="button"
                    class="remove-order"
                    onclick="removerPedido(${item.id})">

                    🗑️ Remover

                </button>

            </div>

        `;

        container.appendChild(card);

    });


    const resumo =
        document.createElement("div");

    resumo.className =
        "cart-summary";

    resumo.innerHTML = `

        <div class="summary-line">

            <span>
                Subtotal
            </span>

            <strong>
                R$ ${formatarReal(valores.subtotal)}
            </strong>

        </div>


        ${
            valores.desconto > 0
            ? `

                <div class="summary-line discount">

                    <span>
                        🔥 Desconto 10%
                    </span>

                    <strong>
                        - R$ ${formatarReal(valores.desconto)}
                    </strong>

                </div>

            `
            : ""
        }


        <div class="summary-total">

            <span>
                Total
            </span>

            <strong>
                R$ ${formatarReal(valores.total)}
            </strong>

        </div>


        <button
            type="button"
            class="btn-primary full"
            onclick="pagarPedido()">

            💳 Pagar pedido

        </button>

    `;

    container.appendChild(resumo);

}


/* =========================
   PAGAMENTO PIX
========================= */

function pagarPedido() {

    const carrinho =
        obterCarrinho();

    if (carrinho.length === 0) {

        alert(
            "🛒 Seu carrinho está vazio!"
        );

        return;
    }

    const valores =
        calcularCarrinho();

    const pixTotal =
        document.getElementById("pixTotal");

    if (pixTotal) {

        pixTotal.textContent =
            "R$ " +
            formatarReal(valores.total);

    }

    const modal =
        document.getElementById("pixModal");

    if (modal) {

        modal.classList.add("show");

    }

}


/* =========================
   FECHAR PIX
========================= */

function fecharPixModal() {

    const modal =
        document.getElementById("pixModal");

    if (modal) {

        modal.classList.remove("show");

    }

}


/* =========================
   COPIAR PIX
========================= */

function copiarPix() {

    const campo =
        document.getElementById("pixKey");

    const mensagem =
        document.getElementById("pixCopyMessage");

    if (!campo) return;

    const chave =
        campo.value;


    function sucesso() {

        if (mensagem) {

            mensagem.textContent =
                "✅ Chave Pix copiada!";

            mensagem.className =
                "pix-copy-message success";

        }

    }


    if (
        navigator.clipboard &&
        window.isSecureContext
    ) {

        navigator.clipboard
            .writeText(chave)
            .then(sucesso)
            .catch(function() {

                campo.select();

                document.execCommand("copy");

                sucesso();

            });

    } else {

        campo.select();

        campo.setSelectionRange(
            0,
            campo.value.length
        );

        document.execCommand("copy");

        sucesso();

    }

}


/* =========================
   CONFIRMAR PAGAMENTO
========================= */

function confirmarPagamento() {

    const carrinho =
        obterCarrinho();

    if (carrinho.length === 0) {

        alert(
            "🛒 Você não possui nenhum pedido."
        );

        fecharPixModal();

        return;
    }

    alert(
        "💚 Pagamento registrado!\n\n" +
        "Agora envie o comprovante pelo atendimento " +
        "para nossa equipe confirmar seu pedido."
    );

    fecharPixModal();

}


/* =========================
   ATENDIMENTO PELO SITE
========================= */

function abrirAtendimento() {

    const modal =
        document.getElementById("atendimentoModal");

    if (modal) {

        modal.classList.add("show");

    }

}


function fecharAtendimento() {

    const modal =
        document.getElementById("atendimentoModal");

    if (modal) {

        modal.classList.remove("show");

    }

}


/* =========================
   ENVIAR ATENDIMENTO PELO GMAIL
========================= */

function enviarAtendimento(event) {

    event.preventDefault();

    const nome =
        document
            .getElementById("atendimentoNome")
            ?.value
            .trim();

    const email =
        document
            .getElementById("atendimentoEmail")
            ?.value
            .trim();

    const assunto =
        document
            .getElementById("atendimentoAssunto")
            ?.value
            .trim();

    const mensagem =
        document
            .getElementById("atendimentoMensagem")
            ?.value
            .trim();


    if (
        !nome ||
        !email ||
        !assunto ||
        !mensagem
    ) {

        alert(
            "🐸 Preencha todos os campos antes de enviar!"
        );

        return;

    }


    const destinatario =
        "wolfstore.digital.br@gmail.com";


    const assuntoFinal =
        "Atendimento Keroppi Store - " +
        assunto;


    const corpo =
        "Olá, Keroppi Store!\n\n" +
        "Nome: " +
        nome +
        "\n" +
        "E-mail: " +
        email +
        "\n\n" +
        "Mensagem:\n" +
        mensagem;


    const gmailUrl =
        "https://mail.google.com/mail/?view=cm" +
        "&fs=1" +
        "&to=" +
        encodeURIComponent(destinatario) +
        "&su=" +
        encodeURIComponent(assuntoFinal) +
        "&body=" +
        encodeURIComponent(corpo);


    window.open(
        gmailUrl,
        "_blank"
    );


    const form =
        document.getElementById(
            "atendimentoForm"
        );

    if (form) {

        form.reset();

    }

    fecharAtendimento();

}


/* =========================
   FECHAR ATENDIMENTO
   CLICANDO FORA
========================= */

document.addEventListener(
    "click",
    function(event) {

        const modal =
            document.getElementById(
                "atendimentoModal"
            );

        if (
            modal &&
            event.target === modal
        ) {

            fecharAtendimento();

        }

    }
);


/* =========================
   FECHAR MODAIS COM ESC
========================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key !== "Escape") return;

        fecharPixModal();
        fecharAtendimento();
        fecharModais();

    }
);


/* =========================
   SAIR DA CONTA
========================= */

function sairDaConta() {

    const confirmar =
        confirm(
            "🐸 Tem certeza que deseja sair da sua conta?"
        );

    if (!confirmar) return;

    localStorage.removeItem(
        "keroppiLogged"
    );

    window.location.href =
        "index.html";

}


/* =========================
   INICIALIZAÇÃO DA HOME
========================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        verificarLoginHome();

        atualizarPedidos();

    }
);