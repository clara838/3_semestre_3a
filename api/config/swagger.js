const documentacao = {
    openapi: '3.0.3',
    info: {
        title: 'API BuscaServ',
        description: 'Documentação da API da plataforma BuscaServ para contratação e oferta de serviços e trabalhos temporários.',
        version: '1.0.0'
    },
    servers: [
        {
            url: 'http://localhost:3000',
            description: 'Servidor Local'
        },
        {
            url: 'https://api-md1dk82nv-clara-dos-santos-munhoz.vercel.app',
            description: 'Servidor Produção'
        }
    ],
    tags: [
        {
            name: 'Login',
            description: 'Autenticação de usuários'
        },
        {
            name: 'Usuários',
            description: 'Operações relacionadas aos usuários'
        },
        {
            name: 'Categorias',
            description: 'Operações relacionadas às categorias de serviços'
        },
        {
            name: 'Serviços',
            description: 'Operações relacionadas aos serviços anunciados'
        },
        {
            name: 'Solicitações',
            description: 'Operações relacionadas às solicitações de contratação'
        }
    ],

    paths: {

        "/login": {
            post: {
                tags: ["Login"],
                summary: "Realizar login",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Login_Usuario"
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Login realizado com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Resposta_Login"
                                }
                            }
                        }
                    },
                    400: {
                        description: "Dados inválidos"
                    },
                    401: {
                        description: "Email ou senha inválidos"
                    },
                    500: {
                        description: "Erro interno do servidor"
                    }
                }
            }
        },

        "/usuarios": {
            get: {
                tags: ["Usuários"],
                summary: "Listar todos os usuários",
                security: [{ bearerAuth: [] }],
                responses: {
                    200: {
                        description: "Usuários listados com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: {
                                        $ref: "#/components/schemas/Listar_Usuarios"
                                    }
                                }
                            }
                        }
                    },
                    401: {
                        description: "Token inválido ou não informado"
                    },
                    500: {
                        description: "Erro interno do servidor"
                    }
                }
            },
            post: {
                tags: ["Usuários"],
                summary: "Cadastrar usuário",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Usuario"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Usuário cadastrado com sucesso"
                    },
                    400: {
                        description: "Dados inválidos"
                    },
                    409: {
                        description: "E-mail já cadastrado"
                    },
                    500: {
                        description: "Erro interno do servidor"
                    }
                }
            }
        },

        "/usuarios/{id_usuario}": {
            put: {
                tags: ["Usuários"],
                summary: "Atualizar usuário",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id_usuario",
                        in: "path",
                        required: true,
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Atualizar_Usuario"
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Usuário atualizado com sucesso"
                    },
                    400: {
                        description: "Dados inválidos"
                    },
                    401: {
                        description: "Token inválido ou não informado"
                    },
                    404: {
                        description: "Usuário não encontrado"
                    },
                    500: {
                        description: "Erro interno do servidor"
                    }
                }
            },

            delete: {
                tags: ["Usuários"],
                summary: "Remover usuário",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id_usuario",
                        in: "path",
                        required: true,
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Usuário removido com sucesso"
                    },
                    401: {
                        description: "Token inválido ou não informado"
                    },
                    404: {
                        description: "Usuário não encontrado"
                    },
                    500: {
                        description: "Erro interno do servidor"
                    }
                }
            },
        },

        "/categorias": {
            get: {
                tags: ["Categorias"],
                summary: "Listar categorias",
                security: [{ bearerAuth: [] }],

                responses: {
                    200: {
                        description: "Categorias listadas"
                    }
                }
            },

            post: {
                tags: ["Categorias"],
                summary: "Cadastrar categoria",
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Categoria"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Categoria cadastrada"
                    }
                }
            }
        },

        "/categorias/{id_categoria}": {
            put: {
                tags: ["Categorias"],
                summary: "Atualizar categoria",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id_categoria",
                        in: "path",
                        required: true,
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Atualizar_Categoria"
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Categoria atualizada"
                    }
                }
            },

            delete: {
                tags: ["Categorias"],
                summary: "Remover categoria",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id_categoria",
                        in: "path",
                        required: true,
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Categoria removida"
                    }
                }
            }
        },

        "/servicos": {
            get: {
                tags: ["Serviços"],
                summary: "Listar serviços",
                security: [{ bearerAuth: [] }],

                responses: {
                    200: {
                        description: "Serviços listados"
                    }
                }
            },


            post: {
                tags: ["Serviços"],
                summary: "Cadastrar serviço",
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Servico"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Serviço cadastrado"
                    },
                    400: {
                        description: "Dados inválidos"
                    },
                    401: {
                        description: "Token inválido"
                    },
                    404: {
                        description: "Categoria não encontrada"
                    },
                    500: {
                        description: "Erro interno do servidor"
                    }
                }

            },
        },

        "/servicos/{id_servico}": {
            put: {
                tags: ["Serviços"],
                summary: "Atualizar serviço",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id_servico",
                        in: "path",
                        required: true,
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Atualizar_Servico"
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Serviço atualizado com sucesso"
                    },
                    400: {
                        description: "Dados inválidos"
                    },
                    401: {
                        description: "Token inválido ou não informado"
                    },
                    404: {
                        description: "Serviço não encontrado"
                    },
                    500: {
                        description: "Erro interno do servidor"
                    }
                }
            },

            delete: {
                tags: ["Serviços"],
                summary: "Remover serviço",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id_servico",
                        in: "path",
                        required: true,
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Serviço removido com sucesso"
                    },
                    401: {
                        description: "Token inválido ou não informado"
                    },
                    404: {
                        description: "Serviço não encontrado"
                    },
                    500: {
                        description: "Erro interno do servidor"
                    }
                }
            },
        },

        "/solicitacoes": {
            get: {
                tags: ["Solicitações"],
                summary: "Listar solicitações",
                security: [{ bearerAuth: [] }],
                responses: {
                    200: {
                        description: "Solicitações listadas com sucesso"
                    },
                    401: {
                        description: "Token inválido ou não informado"
                    },
                    500: {
                        description: "Erro interno do servidor"
                    }
                }
            },

            post: {
                tags: ["Solicitações"],
                summary: "Criar solicitação",
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Solicitacao"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Solicitação criada com sucesso"
                    },
                    400: {
                        description: "Dados inválidos"
                    },
                    401: {
                        description: "Token inválido ou não informado"
                    },
                    404: {
                        description: "Serviço não encontrado"
                    },
                    500: {
                        description: "Erro interno do servidor"
                    }
                }
            },
        },

        "/solicitacoes/{id_solicitacao}": {
            put: {
                tags: ["Solicitações"],
                summary: "Atualizar solicitação",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id_solicitacao",
                        in: "path",
                        required: true,
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Atualizar_Solicitacao"
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Solicitação atualizada com sucesso"
                    },
                    400: {
                        description: "Dados inválidos"
                    },
                    401: {
                        description: "Token inválido ou não informado"
                    },
                    404: {
                        description: "Solicitação não encontrada"
                    },
                    500: {
                        description: "Erro interno do servidor"
                    }
                }
            },

            delete: {
                tags: ["Solicitações"],
                summary: "Remover solicitação",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id_solicitacao",
                        in: "path",
                        required: true,
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Solicitação removida com sucesso"
                    },
                    401: {
                        description: "Token inválido ou não informado"
                    },
                    404: {
                        description: "Solicitação não encontrada"
                    },
                    500: {
                        description: "Erro interno do servidor"
                    }
                }
            },
        }

    },

    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
                description: 'Insira o token JWT obtido no login'
            }
        },

        schemas: {

            Listar_Usuarios: {
                type: "object",
                properties: {
                    id_usuario: {
                        type: "integer",
                        example: 1
                    },
                    nome: {
                        type: "string",
                        example: "João Silva"
                    },
                    email: {
                        type: "string",
                        example: "joao@email.com"
                    },
                    tipo_acesso: {
                        type: "string",
                        example: "cliente"
                    }
                }
            },

            Cadastrar_Usuario: {
                type: "object",
                properties: {
                    nome: {
                        type: "string",
                        example: "João Silva"
                    },
                    email: {
                        type: "string",
                        example: "joao@email.com"
                    },
                    senha: {
                        type: "string",
                        example: "123456"
                    },
                    tipo_acesso: {
                        type: "string",
                        example: "cliente"
                    }
                }
            },

            Atualizar_Usuario: {
                type: "object",
                properties: {
                    nome: {
                        type: "string",
                        example: "João Silva"
                    },
                    email: {
                        type: "string",
                        example: "joao@email.com"
                    },
                    senha: {
                        type: "string",
                        example: "123456"
                    },
                    tipo_acesso: {
                        type: "string",
                        example: "prestador"
                    }
                }
            },

            Listar_Categorias: {
                type: "object",
                properties: {
                    id_categoria: {
                        type: "integer",
                        example: 1
                    },
                    nome: {
                        type: "string",
                        example: "Elétrica"
                    }
                }
            },

            Cadastrar_Categoria: {
                type: "object",
                properties: {
                    nome: {
                        type: "string",
                        example: "Elétrica"
                    }
                }
            },

            Atualizar_Categoria: {
                type: "object",
                properties: {
                    nome: {
                        type: "string",
                        example: "Pintura"
                    }
                }
            },

            Listar_Servicos: {
                type: "object",
                properties: {
                    id_servicos: {
                        type: "integer",
                        example: 1
                    },
                    id_usuario: {
                        type: "integer",
                        example: 1
                    },
                    id_categoria: {
                        type: "integer",
                        example: 4
                    },
                    nome: {
                        type: "string",
                        example: "Instalação de Chuveiro"
                    },
                    descricao: {
                        type: "string",
                        example: "Instalação e troca de chuveiros elétricos"
                    },
                    preco: {
                        type: "number",
                        example: 80
                    },
                    tipo: {
                        type: "string",
                        example: "prestacao_servico"
                    },
                    status: {
                        type: "string",
                        example: "ativo"
                    }
                }
            },

            Cadastrar_Servico: {
                type: "object",
                properties: {
                    id_usuario: {
                        type: "integer",
                        example: 1
                    },
                    id_categoria: {
                        type: "integer",
                        example: 4
                    },
                    nome: {
                        type: "string",
                        example: "Instalação de Chuveiro"
                    },
                    descricao: {
                        type: "string",
                        example: "Instalação e troca de chuveiros elétricos"
                    },
                    preco: {
                        type: "number",
                        example: 80
                    },
                    tipo: {
                        type: "string",
                        example: "prestacao_servico"
                    }
                }
            },

            Atualizar_Servico: {
                type: "object",
                properties: {
                    nome: {
                        type: "string",
                        example: "Instalação de Chuveiro"
                    },
                    descricao: {
                        type: "string",
                        example: "Instalação e troca de chuveiros elétricos"
                    },
                    preco: {
                        type: "number",
                        example: 80
                    },
                    status: {
                        type: "string",
                        example: "ativo"
                    }
                }
            },

            Listar_Solicitacoes: {
                type: "object",
                properties: {
                    id_solicitacao: {
                        type: "integer",
                        example: 1
                    },
                    id_usuario: {
                        type: "integer",
                        example: 1
                    },
                    id_servico: {
                        type: "integer",
                        example: 2
                    },
                    status: {
                        type: "string",
                        example: "pendente"
                    },
                    comentario: {
                        type: "string",
                        example: "Aguardando resposta do prestador"
                    },
                    nota: {
                        type: "integer",
                        example: 5
                    }
                }
            },

            Cadastrar_Solicitacao: {
                type: "object",
                properties: {
                    id_usuario: {
                        type: "integer",
                        example: 1
                    },
                    id_servico: {
                        type: "integer",
                        example: 2
                    }
                },
                example: {
                    id_solicitacao: 5,
                    id_usuario: 2,
                    id_servico: 1,
                    numero_ordem: 1004,
                    status: "concluido",
                    nota: 5,
                    comentario: "Excelente profissional",
                    nome: "Limpeza residencial completa",
                    valor: "120.00",
                    usuario: "Maria Souza",
                    servico: "Instalação de Chuveiro"
                }
            },

            Atualizar_Solicitacao: {
                type: "object",
                properties: {
                    status: {
                        type: "string",
                        example: "concluido"
                    },
                    comentario: {
                        type: "string",
                        example: "Serviço realizado com sucesso"
                    },
                    nota: {
                        type: "integer",
                        example: 5
                    }
                }
            },

            Login_Usuario: {
                type: "object",
                properties: {
                    email: {
                        type: "string",
                        example: "joao@email.com"
                    },
                    senha: {
                        type: "string",
                        example: "123456"
                    }
                }
            },

            Resposta_Login: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Login realizado com sucesso"
                    },

                    token: {
                        type: "string",
                        description: "Token JWT gerado",
                        example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                    },

                    usuario: {
                        type: "object",
                        properties: {
                            id_usuario: {
                                type: "integer",
                                example: 1
                            },
                            nome: {
                                type: "string",
                                example: "João Silva"
                            },
                            email: {
                                type: "string",
                                example: "joao@email.com"
                            }
                        }
                    }
                }
            }

        }
    }
}

export default documentacao;