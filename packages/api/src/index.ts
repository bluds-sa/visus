export { addEstudanteToDisciplina } from "./client/addEstudanteToDisciplina.ts";
export { addUsuarioToInstituicao } from "./client/addUsuarioToInstituicao.ts";
export { adicionarFormacao } from "./client/adicionarFormacao.ts";
export { atualizar } from "./client/atualizar.ts";
export { atualizarComentario } from "./client/atualizarComentario.ts";
export { avaliarResposta } from "./client/avaliarResposta.ts";
export { buscarPorId } from "./client/buscarPorId.ts";
export { createDisciplina } from "./client/createDisciplina.ts";
export { createInstituicao } from "./client/createInstituicao.ts";
export { createPerfilAcessibilidade } from "./client/createPerfilAcessibilidade.ts";
export { createPublicacao } from "./client/createPublicacao.ts";
export { createTarefa } from "./client/createTarefa.ts";
export { criarRespostaComUpload } from "./client/criarRespostaComUpload.ts";
export { deletarArquivo } from "./client/deletarArquivo.ts";
export { deletePublicacao } from "./client/deletePublicacao.ts";
export { downloadArquivo } from "./client/downloadArquivo.ts";
export { enviarResposta } from "./client/enviarResposta.ts";
export { forgotPassword } from "./client/forgotPassword.ts";
export { getAllUsuarios } from "./client/getAllUsuarios.ts";
export { getComentarioById } from "./client/getComentarioById.ts";
export { getDisciplinaById } from "./client/getDisciplinaById.ts";
export { getDisciplinasByEducador } from "./client/getDisciplinasByEducador.ts";
export { getDisciplinasByEstudante } from "./client/getDisciplinasByEstudante.ts";
export { getDisciplinasByInstituicao } from "./client/getDisciplinasByInstituicao.ts";
export { getEducador } from "./client/getEducador.ts";
export { getEstudantesFromDisciplina } from "./client/getEstudantesFromDisciplina.ts";
export { getGestorByEmail } from "./client/getGestorByEmail.ts";
export { getGestorById } from "./client/getGestorById.ts";
export { getInstituicaoByCnpj } from "./client/getInstituicaoByCnpj.ts";
export { getInstituicaoByEmail } from "./client/getInstituicaoByEmail.ts";
export { getInstituicaoById } from "./client/getInstituicaoById.ts";
export { getInstituicoes } from "./client/getInstituicoes.ts";
export { getPerfilByEstudanteId } from "./client/getPerfilByEstudanteId.ts";
export { getPerfilById } from "./client/getPerfilById.ts";
export { getPublicacao } from "./client/getPublicacao.ts";
export { getPublicacoes } from "./client/getPublicacoes.ts";
export { getTarefaById } from "./client/getTarefaById.ts";
export { getTarefasByDisciplina } from "./client/getTarefasByDisciplina.ts";
export { getUsuarioById } from "./client/getUsuarioById.ts";
export { getUsuariosFromInstituicao } from "./client/getUsuariosFromInstituicao.ts";
export { listar } from "./client/listar.ts";
export { listarArquivos } from "./client/listarArquivos.ts";
export { listarFormacoes } from "./client/listarFormacoes.ts";
export { login } from "./client/login.ts";
export { obterComentariosDaPublicacao } from "./client/obterComentariosDaPublicacao.ts";
export { register } from "./client/register.ts";
export { removeEstudanteToDisciplina } from "./client/removeEstudanteToDisciplina.ts";
export { removePerfilAcessibilidade } from "./client/removePerfilAcessibilidade.ts";
export { remover } from "./client/remover.ts";
export { removerComentario } from "./client/removerComentario.ts";
export { removerFormacao } from "./client/removerFormacao.ts";
export { removeTarefa } from "./client/removeTarefa.ts";
export { removeUsuarioFromInstituicao } from "./client/removeUsuarioFromInstituicao.ts";
export { responderComentario } from "./client/responderComentario.ts";
export { responderPublicacao } from "./client/responderPublicacao.ts";
export { updateDisciplina } from "./client/updateDisciplina.ts";
export { updateEducador } from "./client/updateEducador.ts";
export { updateGestor } from "./client/updateGestor.ts";
export { updateInstituicao } from "./client/updateInstituicao.ts";
export { updatePassword } from "./client/updatePassword.ts";
export { updatePerfilAcessibilidade } from "./client/updatePerfilAcessibilidade.ts";
export { updatePublicacao } from "./client/updatePublicacao.ts";
export { updateTarefa } from "./client/updateTarefa.ts";
export { uploadArquivo } from "./client/uploadArquivo.ts";
export { validateToken } from "./client/validateToken.ts";
export type {
    AddEstudanteToDisciplina200,
    AddEstudanteToDisciplina404,
    AddEstudanteToDisciplinaMutation,
    AddEstudanteToDisciplinaMutationResponse,
    AddEstudanteToDisciplinaPathParams,
    AddEstudanteToDisciplinaQueryParams,
} from "./models/AddEstudanteToDisciplina.ts";
export type {
    AddUsuarioToInstituicao200,
    AddUsuarioToInstituicao404,
    AddUsuarioToInstituicao409,
    AddUsuarioToInstituicaoMutation,
    AddUsuarioToInstituicaoMutationResponse,
    AddUsuarioToInstituicaoPathParams,
} from "./models/AddUsuarioToInstituicao.ts";
export type {
    AdicionarFormacao200,
    AdicionarFormacaoMutation,
    AdicionarFormacaoMutationRequest,
    AdicionarFormacaoMutationResponse,
    AdicionarFormacaoPathParams,
} from "./models/AdicionarFormacao.ts";
export type { ArquivoDTO } from "./models/ArquivoDTO.ts";
export type {
    Atualizar200,
    Atualizar400,
    Atualizar404,
    AtualizarMutation,
    AtualizarMutationRequest,
    AtualizarMutationResponse,
    AtualizarPathParams,
} from "./models/Atualizar.ts";
export type {
    AtualizarComentario200,
    AtualizarComentario404,
    AtualizarComentarioMutation,
    AtualizarComentarioMutationRequest,
    AtualizarComentarioMutationResponse,
    AtualizarComentarioPathParams,
} from "./models/AtualizarComentario.ts";
export type { AuthenticationDTO } from "./models/AuthenticationDTO.ts";
export type {
    AvaliarResposta200,
    AvaliarRespostaMutation,
    AvaliarRespostaMutationRequest,
    AvaliarRespostaMutationResponse,
    AvaliarRespostaPathParams,
} from "./models/AvaliarResposta.ts";
export type { AvaliarRespostaDTO } from "./models/AvaliarRespostaDTO.ts";
export type {
    BuscarPorId200,
    BuscarPorId404,
    BuscarPorIdPathParams,
    BuscarPorIdQuery,
    BuscarPorIdQueryResponse,
} from "./models/BuscarPorId.ts";
export type { ComentarioSummaryDTO } from "./models/ComentarioSummaryDTO.ts";
export type { CreateComentarioDTO } from "./models/CreateComentarioDTO.ts";
export type {
    CreateDisciplina201,
    CreateDisciplina404,
    CreateDisciplina409,
    CreateDisciplinaMutation,
    CreateDisciplinaMutationRequest,
    CreateDisciplinaMutationResponse,
} from "./models/CreateDisciplina.ts";
export type { CreateDisciplinaDTO } from "./models/CreateDisciplinaDTO.ts";
export type {
    CreateInstituicao201,
    CreateInstituicao409,
    CreateInstituicao422,
    CreateInstituicaoMutation,
    CreateInstituicaoMutationRequest,
    CreateInstituicaoMutationResponse,
} from "./models/CreateInstituicao.ts";
export type { CreateInstituicaoDTO } from "./models/CreateInstituicaoDTO.ts";
export type {
    CreatePerfilAcessibilidade201,
    CreatePerfilAcessibilidade400,
    CreatePerfilAcessibilidade404,
    CreatePerfilAcessibilidadeMutation,
    CreatePerfilAcessibilidadeMutationRequest,
    CreatePerfilAcessibilidadeMutationResponse,
    CreatePerfilAcessibilidadeQueryParams,
} from "./models/CreatePerfilAcessibilidade.ts";
export type {
    CreatePerfilAcessibilidadeDTO,
    CreatePerfilAcessibilidadeDTOTipoDeficienciaEnumKey,
} from "./models/CreatePerfilAcessibilidadeDTO.ts";
export { createPerfilAcessibilidadeDTOTipoDeficienciaEnum } from "./models/CreatePerfilAcessibilidadeDTO.ts";
export type {
    CreatePublicacao201,
    CreatePublicacao403,
    CreatePublicacao404,
    CreatePublicacao409,
    CreatePublicacaoMutation,
    CreatePublicacaoMutationRequest,
    CreatePublicacaoMutationResponse,
} from "./models/CreatePublicacao.ts";
export type { CreatePublicacaoDTO } from "./models/CreatePublicacaoDTO.ts";
export type { CreateRespostaDTO } from "./models/CreateRespostaDTO.ts";
export type { CreateRespostaMultipartDTO } from "./models/CreateRespostaMultipartDTO.ts";
export type {
    CreateTarefa200,
    CreateTarefaMutation,
    CreateTarefaMutationRequest,
    CreateTarefaMutationResponse,
} from "./models/CreateTarefa.ts";
export type { CreateTarefaDTO } from "./models/CreateTarefaDTO.ts";
export type {
    CriarRespostaComUpload200,
    CriarRespostaComUploadMutation,
    CriarRespostaComUploadMutationRequest,
    CriarRespostaComUploadMutationResponse,
} from "./models/CriarRespostaComUpload.ts";
export type {
    DeletarArquivo200,
    DeletarArquivoMutation,
    DeletarArquivoMutationResponse,
    DeletarArquivoPathParams,
    DeletarArquivoQueryParams,
} from "./models/DeletarArquivo.ts";
export type {
    DeletePublicacao204,
    DeletePublicacao404,
    DeletePublicacaoMutation,
    DeletePublicacaoMutationResponse,
    DeletePublicacaoPathParams,
} from "./models/DeletePublicacao.ts";
export type { DisciplinaSummaryDTO } from "./models/DisciplinaSummaryDTO.ts";
export type {
    DownloadArquivo200,
    DownloadArquivoPathParams,
    DownloadArquivoQuery,
    DownloadArquivoQueryResponse,
} from "./models/DownloadArquivo.ts";
export type { EducadorResponseDTO } from "./models/EducadorResponseDTO.ts";
export type { EducadorSummaryDTO } from "./models/EducadorSummaryDTO.ts";
export type { Endereco } from "./models/Endereco.ts";
export type {
    EnviarResposta200,
    EnviarRespostaMutation,
    EnviarRespostaMutationRequest,
    EnviarRespostaMutationResponse,
} from "./models/EnviarResposta.ts";
export type {
    EstudanteListDTO,
    EstudanteListDTOAnoEscolarEnumKey,
    EstudanteListDTOPeriodoEnumKey,
} from "./models/EstudanteListDTO.ts";
export {
    estudanteListDTOAnoEscolarEnum,
    estudanteListDTOPeriodoEnum,
} from "./models/EstudanteListDTO.ts";
export type {
    EstudanteResponseDTO,
    EstudanteResponseDTOAnoEscolarEnumKey,
    EstudanteResponseDTOGeneroEnumKey,
    EstudanteResponseDTOPeriodoEnumKey,
} from "./models/EstudanteResponseDTO.ts";
export {
    estudanteResponseDTOAnoEscolarEnum,
    estudanteResponseDTOGeneroEnum,
    estudanteResponseDTOPeriodoEnum,
} from "./models/EstudanteResponseDTO.ts";
export type {
    EstudanteSummaryDTO,
    EstudanteSummaryDTOAnoEscolarEnumKey,
    EstudanteSummaryDTOGeneroEnumKey,
    EstudanteSummaryDTOPeriodoEnumKey,
} from "./models/EstudanteSummaryDTO.ts";
export {
    estudanteSummaryDTOAnoEscolarEnum,
    estudanteSummaryDTOGeneroEnum,
    estudanteSummaryDTOPeriodoEnum,
} from "./models/EstudanteSummaryDTO.ts";
export type {
    EstudanteUpdateDTO,
    EstudanteUpdateDTOGeneroEnumKey,
} from "./models/EstudanteUpdateDTO.ts";
export { estudanteUpdateDTOGeneroEnum } from "./models/EstudanteUpdateDTO.ts";
export type {
    ForgotPassword200,
    ForgotPasswordMutation,
    ForgotPasswordMutationRequest,
    ForgotPasswordMutationResponse,
} from "./models/ForgotPassword.ts";
export type { FormacaoListResponseDTO } from "./models/FormacaoListResponseDTO.ts";
export type { FormacaoRequestDTO } from "./models/FormacaoRequestDTO.ts";
export type { FormacaoResponseDTO } from "./models/FormacaoResponseDTO.ts";
export type {
    GestorDetailsDTO,
    GestorDetailsDTOGeneroEnumKey,
} from "./models/GestorDetailsDTO.ts";
export { gestorDetailsDTOGeneroEnum } from "./models/GestorDetailsDTO.ts";
export type { GestorGetByEmailDTO } from "./models/GestorGetByEmailDTO.ts";
export type {
    GetAllUsuarios200,
    GetAllUsuarios204,
    GetAllUsuariosQuery,
    GetAllUsuariosQueryResponse,
} from "./models/GetAllUsuarios.ts";
export type {
    GetComentarioById200,
    GetComentarioById404,
    GetComentarioByIdPathParams,
    GetComentarioByIdQuery,
    GetComentarioByIdQueryResponse,
} from "./models/GetComentarioById.ts";
export type {
    GetDisciplinaById200,
    GetDisciplinaById404,
    GetDisciplinaByIdPathParams,
    GetDisciplinaByIdQuery,
    GetDisciplinaByIdQueryResponse,
} from "./models/GetDisciplinaById.ts";
export type {
    GetDisciplinasByEducador200,
    GetDisciplinasByEducador204,
    GetDisciplinasByEducadorQuery,
    GetDisciplinasByEducadorQueryParams,
    GetDisciplinasByEducadorQueryResponse,
} from "./models/GetDisciplinasByEducador.ts";
export type {
    GetDisciplinasByEstudante200,
    GetDisciplinasByEstudante204,
    GetDisciplinasByEstudante404,
    GetDisciplinasByEstudanteQuery,
    GetDisciplinasByEstudanteQueryParams,
    GetDisciplinasByEstudanteQueryResponse,
} from "./models/GetDisciplinasByEstudante.ts";
export type {
    GetDisciplinasByInstituicao200,
    GetDisciplinasByInstituicao204,
    GetDisciplinasByInstituicao404,
    GetDisciplinasByInstituicaoQuery,
    GetDisciplinasByInstituicaoQueryParams,
    GetDisciplinasByInstituicaoQueryResponse,
} from "./models/GetDisciplinasByInstituicao.ts";
export type {
    GetEducador200,
    GetEducadorPathParams,
    GetEducadorQuery,
    GetEducadorQueryResponse,
} from "./models/GetEducador.ts";
export type {
    GetEstudantesFromDisciplina200,
    GetEstudantesFromDisciplina204,
    GetEstudantesFromDisciplina404,
    GetEstudantesFromDisciplinaPathParams,
    GetEstudantesFromDisciplinaQuery,
    GetEstudantesFromDisciplinaQueryResponse,
} from "./models/GetEstudantesFromDisciplina.ts";
export type {
    GetGestorByEmail200,
    GetGestorByEmail400,
    GetGestorByEmail404,
    GetGestorByEmailQuery,
    GetGestorByEmailQueryRequest,
    GetGestorByEmailQueryResponse,
} from "./models/GetGestorByEmail.ts";
export type {
    GetGestorById200,
    GetGestorById400,
    GetGestorById404,
    GetGestorByIdPathParams,
    GetGestorByIdQuery,
    GetGestorByIdQueryResponse,
} from "./models/GetGestorById.ts";
export type {
    GetInstituicaoByCnpj200,
    GetInstituicaoByCnpj404,
    GetInstituicaoByCnpjQuery,
    GetInstituicaoByCnpjQueryRequest,
    GetInstituicaoByCnpjQueryResponse,
} from "./models/GetInstituicaoByCnpj.ts";
export type {
    GetInstituicaoByEmail200,
    GetInstituicaoByEmailQuery,
    GetInstituicaoByEmailQueryRequest,
    GetInstituicaoByEmailQueryResponse,
} from "./models/GetInstituicaoByEmail.ts";
export type {
    GetInstituicaoById200,
    GetInstituicaoById404,
    GetInstituicaoByIdPathParams,
    GetInstituicaoByIdQuery,
    GetInstituicaoByIdQueryResponse,
} from "./models/GetInstituicaoById.ts";
export type {
    GetInstituicoes200,
    GetInstituicoes204,
    GetInstituicoesQuery,
    GetInstituicoesQueryResponse,
} from "./models/GetInstituicoes.ts";
export type {
    GetPerfilByEstudanteId200,
    GetPerfilByEstudanteId404,
    GetPerfilByEstudanteIdPathParams,
    GetPerfilByEstudanteIdQuery,
    GetPerfilByEstudanteIdQueryResponse,
} from "./models/GetPerfilByEstudanteId.ts";
export type {
    GetPerfilById200,
    GetPerfilById404,
    GetPerfilByIdPathParams,
    GetPerfilByIdQuery,
    GetPerfilByIdQueryResponse,
} from "./models/GetPerfilById.ts";
export type {
    GetPublicacao200,
    GetPublicacao404,
    GetPublicacaoPathParams,
    GetPublicacaoQuery,
    GetPublicacaoQueryResponse,
} from "./models/GetPublicacao.ts";
export type {
    GetPublicacoes200,
    GetPublicacoes204,
    GetPublicacoes404,
    GetPublicacoesQuery,
    GetPublicacoesQueryParams,
    GetPublicacoesQueryResponse,
} from "./models/GetPublicacoes.ts";
export type {
    GetTarefaById200,
    GetTarefaByIdPathParams,
    GetTarefaByIdQuery,
    GetTarefaByIdQueryResponse,
} from "./models/GetTarefaById.ts";
export type {
    GetTarefasByDisciplina200,
    GetTarefasByDisciplinaPathParams,
    GetTarefasByDisciplinaQuery,
    GetTarefasByDisciplinaQueryResponse,
} from "./models/GetTarefasByDisciplina.ts";
export type {
    GetUsuarioById200,
    GetUsuarioById404,
    GetUsuarioByIdPathParams,
    GetUsuarioByIdQuery,
    GetUsuarioByIdQueryResponse,
} from "./models/GetUsuarioById.ts";
export type {
    GetUsuariosFromInstituicao200,
    GetUsuariosFromInstituicao204,
    GetUsuariosFromInstituicao404,
    GetUsuariosFromInstituicaoPathParams,
    GetUsuariosFromInstituicaoQuery,
    GetUsuariosFromInstituicaoQueryResponse,
} from "./models/GetUsuariosFromInstituicao.ts";
export type { InstituicaoCnpjDTO } from "./models/InstituicaoCnpjDTO.ts";
export type { InstituicaoDetailsDTO } from "./models/InstituicaoDetailsDTO.ts";
export type { InstituicaoEmailDTO } from "./models/InstituicaoEmailDTO.ts";
export type {
    Listar200,
    Listar404,
    ListarQuery,
    ListarQueryParams,
    ListarQueryParamsAnoEscolarEnumKey,
    ListarQueryParamsPeriodoEnumKey,
    ListarQueryResponse,
} from "./models/Listar.ts";
export {
    listarQueryParamsAnoEscolarEnum,
    listarQueryParamsPeriodoEnum,
} from "./models/Listar.ts";
export type {
    ListarArquivos200,
    ListarArquivos204,
    ListarArquivosPathParams,
    ListarArquivosQuery,
    ListarArquivosQueryResponse,
} from "./models/ListarArquivos.ts";
export type {
    ListarFormacoes200,
    ListarFormacoesPathParams,
    ListarFormacoesQuery,
    ListarFormacoesQueryResponse,
} from "./models/ListarFormacoes.ts";
export type {
    Login200,
    Login400,
    LoginMutation,
    LoginMutationRequest,
    LoginMutationResponse,
} from "./models/Login.ts";
export type {
    ObterComentariosDaPublicacao200,
    ObterComentariosDaPublicacao204,
    ObterComentariosDaPublicacao404,
    ObterComentariosDaPublicacaoQuery,
    ObterComentariosDaPublicacaoQueryParams,
    ObterComentariosDaPublicacaoQueryResponse,
} from "./models/ObterComentariosDaPublicacao.ts";
export type { PasswordResetDTO } from "./models/PasswordResetDTO.ts";
export type { PublicacaoDetailsDTO } from "./models/PublicacaoDetailsDTO.ts";
export type { PublicacaoSummaryDTO } from "./models/PublicacaoSummaryDTO.ts";
export type {
    Register201,
    Register400,
    RegisterMutation,
    RegisterMutationRequest,
    RegisterMutationResponse,
} from "./models/Register.ts";
export type {
    RegisterDTO,
    RegisterDTOAnoEscolarEnumKey,
    RegisterDTOGeneroEnumKey,
    RegisterDTOPeriodoEnumKey,
    RegisterDTOUserTypeEnumKey,
} from "./models/RegisterDTO.ts";
export {
    registerDTOAnoEscolarEnum,
    registerDTOGeneroEnum,
    registerDTOPeriodoEnum,
    registerDTOUserTypeEnum,
} from "./models/RegisterDTO.ts";
export type {
    RemoveEstudanteToDisciplina200,
    RemoveEstudanteToDisciplina404,
    RemoveEstudanteToDisciplinaMutation,
    RemoveEstudanteToDisciplinaMutationResponse,
    RemoveEstudanteToDisciplinaPathParams,
    RemoveEstudanteToDisciplinaQueryParams,
} from "./models/RemoveEstudanteToDisciplina.ts";
export type {
    RemovePerfilAcessibilidade204,
    RemovePerfilAcessibilidade404,
    RemovePerfilAcessibilidadeMutation,
    RemovePerfilAcessibilidadeMutationResponse,
    RemovePerfilAcessibilidadePathParams,
} from "./models/RemovePerfilAcessibilidade.ts";
export type {
    Remover204,
    Remover404,
    RemoverMutation,
    RemoverMutationResponse,
    RemoverPathParams,
} from "./models/Remover.ts";
export type {
    RemoverComentario204,
    RemoverComentario404,
    RemoverComentarioMutation,
    RemoverComentarioMutationResponse,
    RemoverComentarioPathParams,
} from "./models/RemoverComentario.ts";
export type {
    RemoverFormacao204,
    RemoverFormacaoMutation,
    RemoverFormacaoMutationResponse,
    RemoverFormacaoPathParams,
} from "./models/RemoverFormacao.ts";
export type {
    RemoveTarefa200,
    RemoveTarefaMutation,
    RemoveTarefaMutationResponse,
    RemoveTarefaPathParams,
} from "./models/RemoveTarefa.ts";
export type {
    RemoveUsuarioFromInstituicao200,
    RemoveUsuarioFromInstituicao404,
    RemoveUsuarioFromInstituicao409,
    RemoveUsuarioFromInstituicaoMutation,
    RemoveUsuarioFromInstituicaoMutationResponse,
    RemoveUsuarioFromInstituicaoPathParams,
} from "./models/RemoveUsuarioFromInstituicao.ts";
export type { RequestResetDTO } from "./models/RequestResetDTO.ts";
export type {
    ResponderComentario200,
    ResponderComentario404,
    ResponderComentario409,
    ResponderComentarioMutation,
    ResponderComentarioMutationRequest,
    ResponderComentarioMutationResponse,
    ResponderComentarioQueryParams,
} from "./models/ResponderComentario.ts";
export type {
    ResponderPublicacao201,
    ResponderPublicacao404,
    ResponderPublicacao409,
    ResponderPublicacaoMutation,
    ResponderPublicacaoMutationRequest,
    ResponderPublicacaoMutationResponse,
    ResponderPublicacaoQueryParams,
} from "./models/ResponderPublicacao.ts";
export type { RespostaAComentarioSummaryDTO } from "./models/RespostaAComentarioSummaryDTO.ts";
export type { RespostaDTO } from "./models/RespostaDTO.ts";
export type { SummaryTarefaDTO } from "./models/SummaryTarefaDTO.ts";
export type { TarefaDetailsDTO } from "./models/TarefaDetailsDTO.ts";
export type { UpdateComentarioDTO } from "./models/UpdateComentarioDTO.ts";
export type {
    UpdateDisciplina200,
    UpdateDisciplina404,
    UpdateDisciplina409,
    UpdateDisciplinaMutation,
    UpdateDisciplinaMutationRequest,
    UpdateDisciplinaMutationResponse,
    UpdateDisciplinaPathParams,
} from "./models/UpdateDisciplina.ts";
export type { UpdateDisciplinaDTO } from "./models/UpdateDisciplinaDTO.ts";
export type {
    UpdateEducador200,
    UpdateEducador404,
    UpdateEducador409,
    UpdateEducadorMutation,
    UpdateEducadorMutationRequest,
    UpdateEducadorMutationResponse,
    UpdateEducadorPathParams,
} from "./models/UpdateEducador.ts";
export type {
    UpdateEducadorDTO,
    UpdateEducadorDTOGeneroEnumKey,
} from "./models/UpdateEducadorDTO.ts";
export { updateEducadorDTOGeneroEnum } from "./models/UpdateEducadorDTO.ts";
export type {
    UpdateGestor200,
    UpdateGestor400,
    UpdateGestor404,
    UpdateGestorMutation,
    UpdateGestorMutationRequest,
    UpdateGestorMutationResponse,
    UpdateGestorPathParams,
} from "./models/UpdateGestor.ts";
export type {
    UpdateGestorDTO,
    UpdateGestorDTOGeneroEnumKey,
} from "./models/UpdateGestorDTO.ts";
export { updateGestorDTOGeneroEnum } from "./models/UpdateGestorDTO.ts";
export type {
    UpdateInstituicao200,
    UpdateInstituicao404,
    UpdateInstituicao422,
    UpdateInstituicaoMutation,
    UpdateInstituicaoMutationRequest,
    UpdateInstituicaoMutationResponse,
    UpdateInstituicaoPathParams,
} from "./models/UpdateInstituicao.ts";
export type { UpdateInstituicaoDTO } from "./models/UpdateInstituicaoDTO.ts";
export type {
    UpdatePassword200,
    UpdatePassword400,
    UpdatePasswordMutation,
    UpdatePasswordMutationRequest,
    UpdatePasswordMutationResponse,
} from "./models/UpdatePassword.ts";
export type {
    UpdatePerfilAcessibilidade200,
    UpdatePerfilAcessibilidade400,
    UpdatePerfilAcessibilidade404,
    UpdatePerfilAcessibilidadeMutation,
    UpdatePerfilAcessibilidadeMutationRequest,
    UpdatePerfilAcessibilidadeMutationResponse,
    UpdatePerfilAcessibilidadePathParams,
} from "./models/UpdatePerfilAcessibilidade.ts";
export type {
    UpdatePerfilAcessibilidadeDTO,
    UpdatePerfilAcessibilidadeDTOTipoDeficienciaEnumKey,
} from "./models/UpdatePerfilAcessibilidadeDTO.ts";
export { updatePerfilAcessibilidadeDTOTipoDeficienciaEnum } from "./models/UpdatePerfilAcessibilidadeDTO.ts";
export type {
    UpdatePublicacao200,
    UpdatePublicacao404,
    UpdatePublicacao409,
    UpdatePublicacaoMutation,
    UpdatePublicacaoMutationRequest,
    UpdatePublicacaoMutationResponse,
    UpdatePublicacaoPathParams,
} from "./models/UpdatePublicacao.ts";
export type { UpdatePublicacaoDTO } from "./models/UpdatePublicacaoDTO.ts";
export type {
    UpdateTarefa200,
    UpdateTarefaMutation,
    UpdateTarefaMutationRequest,
    UpdateTarefaMutationResponse,
    UpdateTarefaPathParams,
} from "./models/UpdateTarefa.ts";
export type { UpdateTarefaDTO } from "./models/UpdateTarefaDTO.ts";
export type {
    UploadArquivo201,
    UploadArquivo400,
    UploadArquivo404,
    UploadArquivoMutation,
    UploadArquivoMutationRequest,
    UploadArquivoMutationResponse,
    UploadArquivoPathParams,
    UploadArquivoQueryParams,
} from "./models/UploadArquivo.ts";
export type {
    UsuarioDetailsDTO,
    UsuarioDetailsDTOGeneroEnumKey,
    UsuarioDetailsDTORolesEnumKey,
} from "./models/UsuarioDetailsDTO.ts";
export {
    usuarioDetailsDTOGeneroEnum,
    usuarioDetailsDTORolesEnum,
} from "./models/UsuarioDetailsDTO.ts";
export type { UsuarioSummaryDTO } from "./models/UsuarioSummaryDTO.ts";
export type {
    ValidateToken200,
    ValidateToken400,
    ValidateTokenMutation,
    ValidateTokenMutationResponse,
    ValidateTokenQueryParams,
} from "./models/ValidateToken.ts";
export type { DeletarArquivoMutationKey } from "./react-query/arquivoControllerController/useDeletarArquivo.ts";
export {
    deletarArquivoMutationKey,
    deletarArquivoMutationOptions,
    useDeletarArquivo,
} from "./react-query/arquivoControllerController/useDeletarArquivo.ts";
export type { DownloadArquivoQueryKey } from "./react-query/arquivoControllerController/useDownloadArquivo.ts";
export {
    downloadArquivoQueryKey,
    downloadArquivoQueryOptions,
    useDownloadArquivo,
} from "./react-query/arquivoControllerController/useDownloadArquivo.ts";
export type { DownloadArquivoSuspenseQueryKey } from "./react-query/arquivoControllerController/useDownloadArquivoSuspense.ts";
export {
    downloadArquivoSuspenseQueryKey,
    downloadArquivoSuspenseQueryOptions,
    useDownloadArquivoSuspense,
} from "./react-query/arquivoControllerController/useDownloadArquivoSuspense.ts";
export type { ListarArquivosQueryKey } from "./react-query/arquivoControllerController/useListarArquivos.ts";
export {
    listarArquivosQueryKey,
    listarArquivosQueryOptions,
    useListarArquivos,
} from "./react-query/arquivoControllerController/useListarArquivos.ts";
export type { ListarArquivosSuspenseQueryKey } from "./react-query/arquivoControllerController/useListarArquivosSuspense.ts";
export {
    listarArquivosSuspenseQueryKey,
    listarArquivosSuspenseQueryOptions,
    useListarArquivosSuspense,
} from "./react-query/arquivoControllerController/useListarArquivosSuspense.ts";
export type { UploadArquivoMutationKey } from "./react-query/arquivoControllerController/useUploadArquivo.ts";
export {
    uploadArquivoMutationKey,
    uploadArquivoMutationOptions,
    useUploadArquivo,
} from "./react-query/arquivoControllerController/useUploadArquivo.ts";
export type { LoginMutationKey } from "./react-query/authenticationController/useLogin.ts";
export {
    loginMutationKey,
    loginMutationOptions,
    useLogin,
} from "./react-query/authenticationController/useLogin.ts";
export type { RegisterMutationKey } from "./react-query/authenticationController/useRegister.ts";
export {
    registerMutationKey,
    registerMutationOptions,
    useRegister,
} from "./react-query/authenticationController/useRegister.ts";
export type { GetAllUsuariosQueryKey } from "./react-query/buscaDeUsuriosController/useGetAllUsuarios.ts";
export {
    getAllUsuariosQueryKey,
    getAllUsuariosQueryOptions,
    useGetAllUsuarios,
} from "./react-query/buscaDeUsuriosController/useGetAllUsuarios.ts";
export type { GetAllUsuariosSuspenseQueryKey } from "./react-query/buscaDeUsuriosController/useGetAllUsuariosSuspense.ts";
export {
    getAllUsuariosSuspenseQueryKey,
    getAllUsuariosSuspenseQueryOptions,
    useGetAllUsuariosSuspense,
} from "./react-query/buscaDeUsuriosController/useGetAllUsuariosSuspense.ts";
export type { GetUsuarioByIdQueryKey } from "./react-query/buscaDeUsuriosController/useGetUsuarioById.ts";
export {
    getUsuarioByIdQueryKey,
    getUsuarioByIdQueryOptions,
    useGetUsuarioById,
} from "./react-query/buscaDeUsuriosController/useGetUsuarioById.ts";
export type { GetUsuarioByIdSuspenseQueryKey } from "./react-query/buscaDeUsuriosController/useGetUsuarioByIdSuspense.ts";
export {
    getUsuarioByIdSuspenseQueryKey,
    getUsuarioByIdSuspenseQueryOptions,
    useGetUsuarioByIdSuspense,
} from "./react-query/buscaDeUsuriosController/useGetUsuarioByIdSuspense.ts";
export type { AdicionarFormacaoMutationKey } from "./react-query/EducadoresController/useAdicionarFormacao.ts";
export {
    adicionarFormacaoMutationKey,
    adicionarFormacaoMutationOptions,
    useAdicionarFormacao,
} from "./react-query/EducadoresController/useAdicionarFormacao.ts";
export type { GetEducadorQueryKey } from "./react-query/EducadoresController/useGetEducador.ts";
export {
    getEducadorQueryKey,
    getEducadorQueryOptions,
    useGetEducador,
} from "./react-query/EducadoresController/useGetEducador.ts";
export type { GetEducadorSuspenseQueryKey } from "./react-query/EducadoresController/useGetEducadorSuspense.ts";
export {
    getEducadorSuspenseQueryKey,
    getEducadorSuspenseQueryOptions,
    useGetEducadorSuspense,
} from "./react-query/EducadoresController/useGetEducadorSuspense.ts";
export type { ListarFormacoesQueryKey } from "./react-query/EducadoresController/useListarFormacoes.ts";
export {
    listarFormacoesQueryKey,
    listarFormacoesQueryOptions,
    useListarFormacoes,
} from "./react-query/EducadoresController/useListarFormacoes.ts";
export type { ListarFormacoesSuspenseQueryKey } from "./react-query/EducadoresController/useListarFormacoesSuspense.ts";
export {
    listarFormacoesSuspenseQueryKey,
    listarFormacoesSuspenseQueryOptions,
    useListarFormacoesSuspense,
} from "./react-query/EducadoresController/useListarFormacoesSuspense.ts";
export type { RemoverFormacaoMutationKey } from "./react-query/EducadoresController/useRemoverFormacao.ts";
export {
    removerFormacaoMutationKey,
    removerFormacaoMutationOptions,
    useRemoverFormacao,
} from "./react-query/EducadoresController/useRemoverFormacao.ts";
export type { UpdateEducadorMutationKey } from "./react-query/EducadoresController/useUpdateEducador.ts";
export {
    updateEducadorMutationKey,
    updateEducadorMutationOptions,
    useUpdateEducador,
} from "./react-query/EducadoresController/useUpdateEducador.ts";
export type { AtualizarComentarioMutationKey } from "./react-query/mduloComentriosController/useAtualizarComentario.ts";
export {
    atualizarComentarioMutationKey,
    atualizarComentarioMutationOptions,
    useAtualizarComentario,
} from "./react-query/mduloComentriosController/useAtualizarComentario.ts";
export type { GetComentarioByIdQueryKey } from "./react-query/mduloComentriosController/useGetComentarioById.ts";
export {
    getComentarioByIdQueryKey,
    getComentarioByIdQueryOptions,
    useGetComentarioById,
} from "./react-query/mduloComentriosController/useGetComentarioById.ts";
export type { GetComentarioByIdSuspenseQueryKey } from "./react-query/mduloComentriosController/useGetComentarioByIdSuspense.ts";
export {
    getComentarioByIdSuspenseQueryKey,
    getComentarioByIdSuspenseQueryOptions,
    useGetComentarioByIdSuspense,
} from "./react-query/mduloComentriosController/useGetComentarioByIdSuspense.ts";
export type { ObterComentariosDaPublicacaoQueryKey } from "./react-query/mduloComentriosController/useObterComentariosDaPublicacao.ts";
export {
    obterComentariosDaPublicacaoQueryKey,
    obterComentariosDaPublicacaoQueryOptions,
    useObterComentariosDaPublicacao,
} from "./react-query/mduloComentriosController/useObterComentariosDaPublicacao.ts";
export type { ObterComentariosDaPublicacaoSuspenseQueryKey } from "./react-query/mduloComentriosController/useObterComentariosDaPublicacaoSuspense.ts";
export {
    obterComentariosDaPublicacaoSuspenseQueryKey,
    obterComentariosDaPublicacaoSuspenseQueryOptions,
    useObterComentariosDaPublicacaoSuspense,
} from "./react-query/mduloComentriosController/useObterComentariosDaPublicacaoSuspense.ts";
export type { RemoverComentarioMutationKey } from "./react-query/mduloComentriosController/useRemoverComentario.ts";
export {
    removerComentarioMutationKey,
    removerComentarioMutationOptions,
    useRemoverComentario,
} from "./react-query/mduloComentriosController/useRemoverComentario.ts";
export type { ResponderComentarioMutationKey } from "./react-query/mduloComentriosController/useResponderComentario.ts";
export {
    responderComentarioMutationKey,
    responderComentarioMutationOptions,
    useResponderComentario,
} from "./react-query/mduloComentriosController/useResponderComentario.ts";
export type { ResponderPublicacaoMutationKey } from "./react-query/mduloComentriosController/useResponderPublicacao.ts";
export {
    responderPublicacaoMutationKey,
    responderPublicacaoMutationOptions,
    useResponderPublicacao,
} from "./react-query/mduloComentriosController/useResponderPublicacao.ts";
export type { AtualizarMutationKey } from "./react-query/mduloDeEstudantesController/useAtualizar.ts";
export {
    atualizarMutationKey,
    atualizarMutationOptions,
    useAtualizar,
} from "./react-query/mduloDeEstudantesController/useAtualizar.ts";
export type { BuscarPorIdQueryKey } from "./react-query/mduloDeEstudantesController/useBuscarPorId.ts";
export {
    buscarPorIdQueryKey,
    buscarPorIdQueryOptions,
    useBuscarPorId,
} from "./react-query/mduloDeEstudantesController/useBuscarPorId.ts";
export type { BuscarPorIdSuspenseQueryKey } from "./react-query/mduloDeEstudantesController/useBuscarPorIdSuspense.ts";
export {
    buscarPorIdSuspenseQueryKey,
    buscarPorIdSuspenseQueryOptions,
    useBuscarPorIdSuspense,
} from "./react-query/mduloDeEstudantesController/useBuscarPorIdSuspense.ts";
export type { ListarQueryKey } from "./react-query/mduloDeEstudantesController/useListar.ts";
export {
    listarQueryKey,
    listarQueryOptions,
    useListar,
} from "./react-query/mduloDeEstudantesController/useListar.ts";
export type { ListarSuspenseQueryKey } from "./react-query/mduloDeEstudantesController/useListarSuspense.ts";
export {
    listarSuspenseQueryKey,
    listarSuspenseQueryOptions,
    useListarSuspense,
} from "./react-query/mduloDeEstudantesController/useListarSuspense.ts";
export type { RemoverMutationKey } from "./react-query/mduloDeEstudantesController/useRemover.ts";
export {
    removerMutationKey,
    removerMutationOptions,
    useRemover,
} from "./react-query/mduloDeEstudantesController/useRemover.ts";
export type { GetGestorByEmailQueryKey } from "./react-query/mduloDeGestoresController/useGetGestorByEmail.ts";
export {
    getGestorByEmailQueryKey,
    getGestorByEmailQueryOptions,
    useGetGestorByEmail,
} from "./react-query/mduloDeGestoresController/useGetGestorByEmail.ts";
export type { GetGestorByEmailSuspenseQueryKey } from "./react-query/mduloDeGestoresController/useGetGestorByEmailSuspense.ts";
export {
    getGestorByEmailSuspenseQueryKey,
    getGestorByEmailSuspenseQueryOptions,
    useGetGestorByEmailSuspense,
} from "./react-query/mduloDeGestoresController/useGetGestorByEmailSuspense.ts";
export type { GetGestorByIdQueryKey } from "./react-query/mduloDeGestoresController/useGetGestorById.ts";
export {
    getGestorByIdQueryKey,
    getGestorByIdQueryOptions,
    useGetGestorById,
} from "./react-query/mduloDeGestoresController/useGetGestorById.ts";
export type { GetGestorByIdSuspenseQueryKey } from "./react-query/mduloDeGestoresController/useGetGestorByIdSuspense.ts";
export {
    getGestorByIdSuspenseQueryKey,
    getGestorByIdSuspenseQueryOptions,
    useGetGestorByIdSuspense,
} from "./react-query/mduloDeGestoresController/useGetGestorByIdSuspense.ts";
export type { UpdateGestorMutationKey } from "./react-query/mduloDeGestoresController/useUpdateGestor.ts";
export {
    updateGestorMutationKey,
    updateGestorMutationOptions,
    useUpdateGestor,
} from "./react-query/mduloDeGestoresController/useUpdateGestor.ts";
export type { AddEstudanteToDisciplinaMutationKey } from "./react-query/mduloDisciplinasController/useAddEstudanteToDisciplina.ts";
export {
    addEstudanteToDisciplinaMutationKey,
    addEstudanteToDisciplinaMutationOptions,
    useAddEstudanteToDisciplina,
} from "./react-query/mduloDisciplinasController/useAddEstudanteToDisciplina.ts";
export type { CreateDisciplinaMutationKey } from "./react-query/mduloDisciplinasController/useCreateDisciplina.ts";
export {
    createDisciplinaMutationKey,
    createDisciplinaMutationOptions,
    useCreateDisciplina,
} from "./react-query/mduloDisciplinasController/useCreateDisciplina.ts";
export type { GetDisciplinaByIdQueryKey } from "./react-query/mduloDisciplinasController/useGetDisciplinaById.ts";
export {
    getDisciplinaByIdQueryKey,
    getDisciplinaByIdQueryOptions,
    useGetDisciplinaById,
} from "./react-query/mduloDisciplinasController/useGetDisciplinaById.ts";
export type { GetDisciplinaByIdSuspenseQueryKey } from "./react-query/mduloDisciplinasController/useGetDisciplinaByIdSuspense.ts";
export {
    getDisciplinaByIdSuspenseQueryKey,
    getDisciplinaByIdSuspenseQueryOptions,
    useGetDisciplinaByIdSuspense,
} from "./react-query/mduloDisciplinasController/useGetDisciplinaByIdSuspense.ts";
export type { GetDisciplinasByEducadorQueryKey } from "./react-query/mduloDisciplinasController/useGetDisciplinasByEducador.ts";
export {
    getDisciplinasByEducadorQueryKey,
    getDisciplinasByEducadorQueryOptions,
    useGetDisciplinasByEducador,
} from "./react-query/mduloDisciplinasController/useGetDisciplinasByEducador.ts";
export type { GetDisciplinasByEducadorSuspenseQueryKey } from "./react-query/mduloDisciplinasController/useGetDisciplinasByEducadorSuspense.ts";
export {
    getDisciplinasByEducadorSuspenseQueryKey,
    getDisciplinasByEducadorSuspenseQueryOptions,
    useGetDisciplinasByEducadorSuspense,
} from "./react-query/mduloDisciplinasController/useGetDisciplinasByEducadorSuspense.ts";
export type { GetDisciplinasByEstudanteQueryKey } from "./react-query/mduloDisciplinasController/useGetDisciplinasByEstudante.ts";
export {
    getDisciplinasByEstudanteQueryKey,
    getDisciplinasByEstudanteQueryOptions,
    useGetDisciplinasByEstudante,
} from "./react-query/mduloDisciplinasController/useGetDisciplinasByEstudante.ts";
export type { GetDisciplinasByEstudanteSuspenseQueryKey } from "./react-query/mduloDisciplinasController/useGetDisciplinasByEstudanteSuspense.ts";
export {
    getDisciplinasByEstudanteSuspenseQueryKey,
    getDisciplinasByEstudanteSuspenseQueryOptions,
    useGetDisciplinasByEstudanteSuspense,
} from "./react-query/mduloDisciplinasController/useGetDisciplinasByEstudanteSuspense.ts";
export type { GetDisciplinasByInstituicaoQueryKey } from "./react-query/mduloDisciplinasController/useGetDisciplinasByInstituicao.ts";
export {
    getDisciplinasByInstituicaoQueryKey,
    getDisciplinasByInstituicaoQueryOptions,
    useGetDisciplinasByInstituicao,
} from "./react-query/mduloDisciplinasController/useGetDisciplinasByInstituicao.ts";
export type { GetDisciplinasByInstituicaoSuspenseQueryKey } from "./react-query/mduloDisciplinasController/useGetDisciplinasByInstituicaoSuspense.ts";
export {
    getDisciplinasByInstituicaoSuspenseQueryKey,
    getDisciplinasByInstituicaoSuspenseQueryOptions,
    useGetDisciplinasByInstituicaoSuspense,
} from "./react-query/mduloDisciplinasController/useGetDisciplinasByInstituicaoSuspense.ts";
export type { GetEstudantesFromDisciplinaQueryKey } from "./react-query/mduloDisciplinasController/useGetEstudantesFromDisciplina.ts";
export {
    getEstudantesFromDisciplinaQueryKey,
    getEstudantesFromDisciplinaQueryOptions,
    useGetEstudantesFromDisciplina,
} from "./react-query/mduloDisciplinasController/useGetEstudantesFromDisciplina.ts";
export type { GetEstudantesFromDisciplinaSuspenseQueryKey } from "./react-query/mduloDisciplinasController/useGetEstudantesFromDisciplinaSuspense.ts";
export {
    getEstudantesFromDisciplinaSuspenseQueryKey,
    getEstudantesFromDisciplinaSuspenseQueryOptions,
    useGetEstudantesFromDisciplinaSuspense,
} from "./react-query/mduloDisciplinasController/useGetEstudantesFromDisciplinaSuspense.ts";
export type { RemoveEstudanteToDisciplinaMutationKey } from "./react-query/mduloDisciplinasController/useRemoveEstudanteToDisciplina.ts";
export {
    removeEstudanteToDisciplinaMutationKey,
    removeEstudanteToDisciplinaMutationOptions,
    useRemoveEstudanteToDisciplina,
} from "./react-query/mduloDisciplinasController/useRemoveEstudanteToDisciplina.ts";
export type { UpdateDisciplinaMutationKey } from "./react-query/mduloDisciplinasController/useUpdateDisciplina.ts";
export {
    updateDisciplinaMutationKey,
    updateDisciplinaMutationOptions,
    useUpdateDisciplina,
} from "./react-query/mduloDisciplinasController/useUpdateDisciplina.ts";
export type { AddUsuarioToInstituicaoMutationKey } from "./react-query/mduloInstituiesDeEnsinoController/useAddUsuarioToInstituicao.ts";
export {
    addUsuarioToInstituicaoMutationKey,
    addUsuarioToInstituicaoMutationOptions,
    useAddUsuarioToInstituicao,
} from "./react-query/mduloInstituiesDeEnsinoController/useAddUsuarioToInstituicao.ts";
export type { CreateInstituicaoMutationKey } from "./react-query/mduloInstituiesDeEnsinoController/useCreateInstituicao.ts";
export {
    createInstituicaoMutationKey,
    createInstituicaoMutationOptions,
    useCreateInstituicao,
} from "./react-query/mduloInstituiesDeEnsinoController/useCreateInstituicao.ts";
export type { GetInstituicaoByCnpjQueryKey } from "./react-query/mduloInstituiesDeEnsinoController/useGetInstituicaoByCnpj.ts";
export {
    getInstituicaoByCnpjQueryKey,
    getInstituicaoByCnpjQueryOptions,
    useGetInstituicaoByCnpj,
} from "./react-query/mduloInstituiesDeEnsinoController/useGetInstituicaoByCnpj.ts";
export type { GetInstituicaoByCnpjSuspenseQueryKey } from "./react-query/mduloInstituiesDeEnsinoController/useGetInstituicaoByCnpjSuspense.ts";
export {
    getInstituicaoByCnpjSuspenseQueryKey,
    getInstituicaoByCnpjSuspenseQueryOptions,
    useGetInstituicaoByCnpjSuspense,
} from "./react-query/mduloInstituiesDeEnsinoController/useGetInstituicaoByCnpjSuspense.ts";
export type { GetInstituicaoByEmailQueryKey } from "./react-query/mduloInstituiesDeEnsinoController/useGetInstituicaoByEmail.ts";
export {
    getInstituicaoByEmailQueryKey,
    getInstituicaoByEmailQueryOptions,
    useGetInstituicaoByEmail,
} from "./react-query/mduloInstituiesDeEnsinoController/useGetInstituicaoByEmail.ts";
export type { GetInstituicaoByEmailSuspenseQueryKey } from "./react-query/mduloInstituiesDeEnsinoController/useGetInstituicaoByEmailSuspense.ts";
export {
    getInstituicaoByEmailSuspenseQueryKey,
    getInstituicaoByEmailSuspenseQueryOptions,
    useGetInstituicaoByEmailSuspense,
} from "./react-query/mduloInstituiesDeEnsinoController/useGetInstituicaoByEmailSuspense.ts";
export type { GetInstituicaoByIdQueryKey } from "./react-query/mduloInstituiesDeEnsinoController/useGetInstituicaoById.ts";
export {
    getInstituicaoByIdQueryKey,
    getInstituicaoByIdQueryOptions,
    useGetInstituicaoById,
} from "./react-query/mduloInstituiesDeEnsinoController/useGetInstituicaoById.ts";
export type { GetInstituicaoByIdSuspenseQueryKey } from "./react-query/mduloInstituiesDeEnsinoController/useGetInstituicaoByIdSuspense.ts";
export {
    getInstituicaoByIdSuspenseQueryKey,
    getInstituicaoByIdSuspenseQueryOptions,
    useGetInstituicaoByIdSuspense,
} from "./react-query/mduloInstituiesDeEnsinoController/useGetInstituicaoByIdSuspense.ts";
export type { GetInstituicoesQueryKey } from "./react-query/mduloInstituiesDeEnsinoController/useGetInstituicoes.ts";
export {
    getInstituicoesQueryKey,
    getInstituicoesQueryOptions,
    useGetInstituicoes,
} from "./react-query/mduloInstituiesDeEnsinoController/useGetInstituicoes.ts";
export type { GetInstituicoesSuspenseQueryKey } from "./react-query/mduloInstituiesDeEnsinoController/useGetInstituicoesSuspense.ts";
export {
    getInstituicoesSuspenseQueryKey,
    getInstituicoesSuspenseQueryOptions,
    useGetInstituicoesSuspense,
} from "./react-query/mduloInstituiesDeEnsinoController/useGetInstituicoesSuspense.ts";
export type { GetUsuariosFromInstituicaoQueryKey } from "./react-query/mduloInstituiesDeEnsinoController/useGetUsuariosFromInstituicao.ts";
export {
    getUsuariosFromInstituicaoQueryKey,
    getUsuariosFromInstituicaoQueryOptions,
    useGetUsuariosFromInstituicao,
} from "./react-query/mduloInstituiesDeEnsinoController/useGetUsuariosFromInstituicao.ts";
export type { GetUsuariosFromInstituicaoSuspenseQueryKey } from "./react-query/mduloInstituiesDeEnsinoController/useGetUsuariosFromInstituicaoSuspense.ts";
export {
    getUsuariosFromInstituicaoSuspenseQueryKey,
    getUsuariosFromInstituicaoSuspenseQueryOptions,
    useGetUsuariosFromInstituicaoSuspense,
} from "./react-query/mduloInstituiesDeEnsinoController/useGetUsuariosFromInstituicaoSuspense.ts";
export type { RemoveUsuarioFromInstituicaoMutationKey } from "./react-query/mduloInstituiesDeEnsinoController/useRemoveUsuarioFromInstituicao.ts";
export {
    removeUsuarioFromInstituicaoMutationKey,
    removeUsuarioFromInstituicaoMutationOptions,
    useRemoveUsuarioFromInstituicao,
} from "./react-query/mduloInstituiesDeEnsinoController/useRemoveUsuarioFromInstituicao.ts";
export type { UpdateInstituicaoMutationKey } from "./react-query/mduloInstituiesDeEnsinoController/useUpdateInstituicao.ts";
export {
    updateInstituicaoMutationKey,
    updateInstituicaoMutationOptions,
    useUpdateInstituicao,
} from "./react-query/mduloInstituiesDeEnsinoController/useUpdateInstituicao.ts";
export type { CreatePerfilAcessibilidadeMutationKey } from "./react-query/mduloPerfilDeAcessibilidadeController/useCreatePerfilAcessibilidade.ts";
export {
    createPerfilAcessibilidadeMutationKey,
    createPerfilAcessibilidadeMutationOptions,
    useCreatePerfilAcessibilidade,
} from "./react-query/mduloPerfilDeAcessibilidadeController/useCreatePerfilAcessibilidade.ts";
export type { GetPerfilByEstudanteIdQueryKey } from "./react-query/mduloPerfilDeAcessibilidadeController/useGetPerfilByEstudanteId.ts";
export {
    getPerfilByEstudanteIdQueryKey,
    getPerfilByEstudanteIdQueryOptions,
    useGetPerfilByEstudanteId,
} from "./react-query/mduloPerfilDeAcessibilidadeController/useGetPerfilByEstudanteId.ts";
export type { GetPerfilByEstudanteIdSuspenseQueryKey } from "./react-query/mduloPerfilDeAcessibilidadeController/useGetPerfilByEstudanteIdSuspense.ts";
export {
    getPerfilByEstudanteIdSuspenseQueryKey,
    getPerfilByEstudanteIdSuspenseQueryOptions,
    useGetPerfilByEstudanteIdSuspense,
} from "./react-query/mduloPerfilDeAcessibilidadeController/useGetPerfilByEstudanteIdSuspense.ts";
export type { GetPerfilByIdQueryKey } from "./react-query/mduloPerfilDeAcessibilidadeController/useGetPerfilById.ts";
export {
    getPerfilByIdQueryKey,
    getPerfilByIdQueryOptions,
    useGetPerfilById,
} from "./react-query/mduloPerfilDeAcessibilidadeController/useGetPerfilById.ts";
export type { GetPerfilByIdSuspenseQueryKey } from "./react-query/mduloPerfilDeAcessibilidadeController/useGetPerfilByIdSuspense.ts";
export {
    getPerfilByIdSuspenseQueryKey,
    getPerfilByIdSuspenseQueryOptions,
    useGetPerfilByIdSuspense,
} from "./react-query/mduloPerfilDeAcessibilidadeController/useGetPerfilByIdSuspense.ts";
export type { RemovePerfilAcessibilidadeMutationKey } from "./react-query/mduloPerfilDeAcessibilidadeController/useRemovePerfilAcessibilidade.ts";
export {
    removePerfilAcessibilidadeMutationKey,
    removePerfilAcessibilidadeMutationOptions,
    useRemovePerfilAcessibilidade,
} from "./react-query/mduloPerfilDeAcessibilidadeController/useRemovePerfilAcessibilidade.ts";
export type { UpdatePerfilAcessibilidadeMutationKey } from "./react-query/mduloPerfilDeAcessibilidadeController/useUpdatePerfilAcessibilidade.ts";
export {
    updatePerfilAcessibilidadeMutationKey,
    updatePerfilAcessibilidadeMutationOptions,
    useUpdatePerfilAcessibilidade,
} from "./react-query/mduloPerfilDeAcessibilidadeController/useUpdatePerfilAcessibilidade.ts";
export type { CreatePublicacaoMutationKey } from "./react-query/mduloPublicaesController/useCreatePublicacao.ts";
export {
    createPublicacaoMutationKey,
    createPublicacaoMutationOptions,
    useCreatePublicacao,
} from "./react-query/mduloPublicaesController/useCreatePublicacao.ts";
export type { DeletePublicacaoMutationKey } from "./react-query/mduloPublicaesController/useDeletePublicacao.ts";
export {
    deletePublicacaoMutationKey,
    deletePublicacaoMutationOptions,
    useDeletePublicacao,
} from "./react-query/mduloPublicaesController/useDeletePublicacao.ts";
export type { GetPublicacaoQueryKey } from "./react-query/mduloPublicaesController/useGetPublicacao.ts";
export {
    getPublicacaoQueryKey,
    getPublicacaoQueryOptions,
    useGetPublicacao,
} from "./react-query/mduloPublicaesController/useGetPublicacao.ts";
export type { GetPublicacaoSuspenseQueryKey } from "./react-query/mduloPublicaesController/useGetPublicacaoSuspense.ts";
export {
    getPublicacaoSuspenseQueryKey,
    getPublicacaoSuspenseQueryOptions,
    useGetPublicacaoSuspense,
} from "./react-query/mduloPublicaesController/useGetPublicacaoSuspense.ts";
export type { GetPublicacoesQueryKey } from "./react-query/mduloPublicaesController/useGetPublicacoes.ts";
export {
    getPublicacoesQueryKey,
    getPublicacoesQueryOptions,
    useGetPublicacoes,
} from "./react-query/mduloPublicaesController/useGetPublicacoes.ts";
export type { GetPublicacoesSuspenseQueryKey } from "./react-query/mduloPublicaesController/useGetPublicacoesSuspense.ts";
export {
    getPublicacoesSuspenseQueryKey,
    getPublicacoesSuspenseQueryOptions,
    useGetPublicacoesSuspense,
} from "./react-query/mduloPublicaesController/useGetPublicacoesSuspense.ts";
export type { UpdatePublicacaoMutationKey } from "./react-query/mduloPublicaesController/useUpdatePublicacao.ts";
export {
    updatePublicacaoMutationKey,
    updatePublicacaoMutationOptions,
    useUpdatePublicacao,
} from "./react-query/mduloPublicaesController/useUpdatePublicacao.ts";
export type { CreateTarefaMutationKey } from "./react-query/mduloTarefasController/useCreateTarefa.ts";
export {
    createTarefaMutationKey,
    createTarefaMutationOptions,
    useCreateTarefa,
} from "./react-query/mduloTarefasController/useCreateTarefa.ts";
export type { GetTarefaByIdQueryKey } from "./react-query/mduloTarefasController/useGetTarefaById.ts";
export {
    getTarefaByIdQueryKey,
    getTarefaByIdQueryOptions,
    useGetTarefaById,
} from "./react-query/mduloTarefasController/useGetTarefaById.ts";
export type { GetTarefaByIdSuspenseQueryKey } from "./react-query/mduloTarefasController/useGetTarefaByIdSuspense.ts";
export {
    getTarefaByIdSuspenseQueryKey,
    getTarefaByIdSuspenseQueryOptions,
    useGetTarefaByIdSuspense,
} from "./react-query/mduloTarefasController/useGetTarefaByIdSuspense.ts";
export type { GetTarefasByDisciplinaQueryKey } from "./react-query/mduloTarefasController/useGetTarefasByDisciplina.ts";
export {
    getTarefasByDisciplinaQueryKey,
    getTarefasByDisciplinaQueryOptions,
    useGetTarefasByDisciplina,
} from "./react-query/mduloTarefasController/useGetTarefasByDisciplina.ts";
export type { GetTarefasByDisciplinaSuspenseQueryKey } from "./react-query/mduloTarefasController/useGetTarefasByDisciplinaSuspense.ts";
export {
    getTarefasByDisciplinaSuspenseQueryKey,
    getTarefasByDisciplinaSuspenseQueryOptions,
    useGetTarefasByDisciplinaSuspense,
} from "./react-query/mduloTarefasController/useGetTarefasByDisciplinaSuspense.ts";
export type { RemoveTarefaMutationKey } from "./react-query/mduloTarefasController/useRemoveTarefa.ts";
export {
    removeTarefaMutationKey,
    removeTarefaMutationOptions,
    useRemoveTarefa,
} from "./react-query/mduloTarefasController/useRemoveTarefa.ts";
export type { UpdateTarefaMutationKey } from "./react-query/mduloTarefasController/useUpdateTarefa.ts";
export {
    updateTarefaMutationKey,
    updateTarefaMutationOptions,
    useUpdateTarefa,
} from "./react-query/mduloTarefasController/useUpdateTarefa.ts";
export type { ForgotPasswordMutationKey } from "./react-query/redefinioDeSenhaController/useForgotPassword.ts";
export {
    forgotPasswordMutationKey,
    forgotPasswordMutationOptions,
    useForgotPassword,
} from "./react-query/redefinioDeSenhaController/useForgotPassword.ts";
export type { UpdatePasswordMutationKey } from "./react-query/redefinioDeSenhaController/useUpdatePassword.ts";
export {
    updatePasswordMutationKey,
    updatePasswordMutationOptions,
    useUpdatePassword,
} from "./react-query/redefinioDeSenhaController/useUpdatePassword.ts";
export type { ValidateTokenMutationKey } from "./react-query/redefinioDeSenhaController/useValidateToken.ts";
export {
    useValidateToken,
    validateTokenMutationKey,
    validateTokenMutationOptions,
} from "./react-query/redefinioDeSenhaController/useValidateToken.ts";
export type { AvaliarRespostaMutationKey } from "./react-query/respostasController/useAvaliarResposta.ts";
export {
    avaliarRespostaMutationKey,
    avaliarRespostaMutationOptions,
    useAvaliarResposta,
} from "./react-query/respostasController/useAvaliarResposta.ts";
export type { CriarRespostaComUploadMutationKey } from "./react-query/respostasController/useCriarRespostaComUpload.ts";
export {
    criarRespostaComUploadMutationKey,
    criarRespostaComUploadMutationOptions,
    useCriarRespostaComUpload,
} from "./react-query/respostasController/useCriarRespostaComUpload.ts";
export type { EnviarRespostaMutationKey } from "./react-query/respostasController/useEnviarResposta.ts";
export {
    enviarRespostaMutationKey,
    enviarRespostaMutationOptions,
    useEnviarResposta,
} from "./react-query/respostasController/useEnviarResposta.ts";
export {
    addEstudanteToDisciplina200Schema,
    addEstudanteToDisciplina404Schema,
    addEstudanteToDisciplinaMutationResponseSchema,
    addEstudanteToDisciplinaPathParamsSchema,
    addEstudanteToDisciplinaQueryParamsSchema,
} from "./zod/addEstudanteToDisciplinaSchema.ts";
export {
    addUsuarioToInstituicao200Schema,
    addUsuarioToInstituicao404Schema,
    addUsuarioToInstituicao409Schema,
    addUsuarioToInstituicaoMutationResponseSchema,
    addUsuarioToInstituicaoPathParamsSchema,
} from "./zod/addUsuarioToInstituicaoSchema.ts";
export {
    adicionarFormacao200Schema,
    adicionarFormacaoMutationRequestSchema,
    adicionarFormacaoMutationResponseSchema,
    adicionarFormacaoPathParamsSchema,
} from "./zod/adicionarFormacaoSchema.ts";
export { arquivoDTOSchema } from "./zod/arquivoDTOSchema.ts";
export {
    atualizarComentario200Schema,
    atualizarComentario404Schema,
    atualizarComentarioMutationRequestSchema,
    atualizarComentarioMutationResponseSchema,
    atualizarComentarioPathParamsSchema,
} from "./zod/atualizarComentarioSchema.ts";
export {
    atualizar200Schema,
    atualizar400Schema,
    atualizar404Schema,
    atualizarMutationRequestSchema,
    atualizarMutationResponseSchema,
    atualizarPathParamsSchema,
} from "./zod/atualizarSchema.ts";
export { authenticationDTOSchema } from "./zod/authenticationDTOSchema.ts";
export { avaliarRespostaDTOSchema } from "./zod/avaliarRespostaDTOSchema.ts";
export {
    avaliarResposta200Schema,
    avaliarRespostaMutationRequestSchema,
    avaliarRespostaMutationResponseSchema,
    avaliarRespostaPathParamsSchema,
} from "./zod/avaliarRespostaSchema.ts";
export {
    buscarPorId200Schema,
    buscarPorId404Schema,
    buscarPorIdPathParamsSchema,
    buscarPorIdQueryResponseSchema,
} from "./zod/buscarPorIdSchema.ts";
export { comentarioSummaryDTOSchema } from "./zod/comentarioSummaryDTOSchema.ts";
export { createComentarioDTOSchema } from "./zod/createComentarioDTOSchema.ts";
export { createDisciplinaDTOSchema } from "./zod/createDisciplinaDTOSchema.ts";
export {
    createDisciplina201Schema,
    createDisciplina404Schema,
    createDisciplina409Schema,
    createDisciplinaMutationRequestSchema,
    createDisciplinaMutationResponseSchema,
} from "./zod/createDisciplinaSchema.ts";
export { createInstituicaoDTOSchema } from "./zod/createInstituicaoDTOSchema.ts";
export {
    createInstituicao201Schema,
    createInstituicao409Schema,
    createInstituicao422Schema,
    createInstituicaoMutationRequestSchema,
    createInstituicaoMutationResponseSchema,
} from "./zod/createInstituicaoSchema.ts";
export { createPerfilAcessibilidadeDTOSchema } from "./zod/createPerfilAcessibilidadeDTOSchema.ts";
export {
    createPerfilAcessibilidade201Schema,
    createPerfilAcessibilidade400Schema,
    createPerfilAcessibilidade404Schema,
    createPerfilAcessibilidadeMutationRequestSchema,
    createPerfilAcessibilidadeMutationResponseSchema,
    createPerfilAcessibilidadeQueryParamsSchema,
} from "./zod/createPerfilAcessibilidadeSchema.ts";
export { createPublicacaoDTOSchema } from "./zod/createPublicacaoDTOSchema.ts";
export {
    createPublicacao201Schema,
    createPublicacao403Schema,
    createPublicacao404Schema,
    createPublicacao409Schema,
    createPublicacaoMutationRequestSchema,
    createPublicacaoMutationResponseSchema,
} from "./zod/createPublicacaoSchema.ts";
export { createRespostaDTOSchema } from "./zod/createRespostaDTOSchema.ts";
export { createRespostaMultipartDTOSchema } from "./zod/createRespostaMultipartDTOSchema.ts";
export { createTarefaDTOSchema } from "./zod/createTarefaDTOSchema.ts";
export {
    createTarefa200Schema,
    createTarefaMutationRequestSchema,
    createTarefaMutationResponseSchema,
} from "./zod/createTarefaSchema.ts";
export {
    criarRespostaComUpload200Schema,
    criarRespostaComUploadMutationRequestSchema,
    criarRespostaComUploadMutationResponseSchema,
} from "./zod/criarRespostaComUploadSchema.ts";
export {
    deletarArquivo200Schema,
    deletarArquivoMutationResponseSchema,
    deletarArquivoPathParamsSchema,
    deletarArquivoQueryParamsSchema,
} from "./zod/deletarArquivoSchema.ts";
export {
    deletePublicacao204Schema,
    deletePublicacao404Schema,
    deletePublicacaoMutationResponseSchema,
    deletePublicacaoPathParamsSchema,
} from "./zod/deletePublicacaoSchema.ts";
export { disciplinaSummaryDTOSchema } from "./zod/disciplinaSummaryDTOSchema.ts";
export {
    downloadArquivo200Schema,
    downloadArquivoPathParamsSchema,
    downloadArquivoQueryResponseSchema,
} from "./zod/downloadArquivoSchema.ts";
export { educadorResponseDTOSchema } from "./zod/educadorResponseDTOSchema.ts";
export { educadorSummaryDTOSchema } from "./zod/educadorSummaryDTOSchema.ts";
export { enderecoSchema } from "./zod/enderecoSchema.ts";
export {
    enviarResposta200Schema,
    enviarRespostaMutationRequestSchema,
    enviarRespostaMutationResponseSchema,
} from "./zod/enviarRespostaSchema.ts";
export { estudanteListDTOSchema } from "./zod/estudanteListDTOSchema.ts";
export { estudanteResponseDTOSchema } from "./zod/estudanteResponseDTOSchema.ts";
export { estudanteSummaryDTOSchema } from "./zod/estudanteSummaryDTOSchema.ts";
export { estudanteUpdateDTOSchema } from "./zod/estudanteUpdateDTOSchema.ts";
export {
    forgotPassword200Schema,
    forgotPasswordMutationRequestSchema,
    forgotPasswordMutationResponseSchema,
} from "./zod/forgotPasswordSchema.ts";
export { formacaoListResponseDTOSchema } from "./zod/formacaoListResponseDTOSchema.ts";
export { formacaoRequestDTOSchema } from "./zod/formacaoRequestDTOSchema.ts";
export { formacaoResponseDTOSchema } from "./zod/formacaoResponseDTOSchema.ts";
export { gestorDetailsDTOSchema } from "./zod/gestorDetailsDTOSchema.ts";
export { gestorGetByEmailDTOSchema } from "./zod/gestorGetByEmailDTOSchema.ts";
export {
    getAllUsuarios200Schema,
    getAllUsuarios204Schema,
    getAllUsuariosQueryResponseSchema,
} from "./zod/getAllUsuariosSchema.ts";
export {
    getComentarioById200Schema,
    getComentarioById404Schema,
    getComentarioByIdPathParamsSchema,
    getComentarioByIdQueryResponseSchema,
} from "./zod/getComentarioByIdSchema.ts";
export {
    getDisciplinaById200Schema,
    getDisciplinaById404Schema,
    getDisciplinaByIdPathParamsSchema,
    getDisciplinaByIdQueryResponseSchema,
} from "./zod/getDisciplinaByIdSchema.ts";
export {
    getDisciplinasByEducador200Schema,
    getDisciplinasByEducador204Schema,
    getDisciplinasByEducadorQueryParamsSchema,
    getDisciplinasByEducadorQueryResponseSchema,
} from "./zod/getDisciplinasByEducadorSchema.ts";
export {
    getDisciplinasByEstudante200Schema,
    getDisciplinasByEstudante204Schema,
    getDisciplinasByEstudante404Schema,
    getDisciplinasByEstudanteQueryParamsSchema,
    getDisciplinasByEstudanteQueryResponseSchema,
} from "./zod/getDisciplinasByEstudanteSchema.ts";
export {
    getDisciplinasByInstituicao200Schema,
    getDisciplinasByInstituicao204Schema,
    getDisciplinasByInstituicao404Schema,
    getDisciplinasByInstituicaoQueryParamsSchema,
    getDisciplinasByInstituicaoQueryResponseSchema,
} from "./zod/getDisciplinasByInstituicaoSchema.ts";
export {
    getEducador200Schema,
    getEducadorPathParamsSchema,
    getEducadorQueryResponseSchema,
} from "./zod/getEducadorSchema.ts";
export {
    getEstudantesFromDisciplina200Schema,
    getEstudantesFromDisciplina204Schema,
    getEstudantesFromDisciplina404Schema,
    getEstudantesFromDisciplinaPathParamsSchema,
    getEstudantesFromDisciplinaQueryResponseSchema,
} from "./zod/getEstudantesFromDisciplinaSchema.ts";
export {
    getGestorByEmail200Schema,
    getGestorByEmail400Schema,
    getGestorByEmail404Schema,
    getGestorByEmailQueryRequestSchema,
    getGestorByEmailQueryResponseSchema,
} from "./zod/getGestorByEmailSchema.ts";
export {
    getGestorById200Schema,
    getGestorById400Schema,
    getGestorById404Schema,
    getGestorByIdPathParamsSchema,
    getGestorByIdQueryResponseSchema,
} from "./zod/getGestorByIdSchema.ts";
export {
    getInstituicaoByCnpj200Schema,
    getInstituicaoByCnpj404Schema,
    getInstituicaoByCnpjQueryRequestSchema,
    getInstituicaoByCnpjQueryResponseSchema,
} from "./zod/getInstituicaoByCnpjSchema.ts";
export {
    getInstituicaoByEmail200Schema,
    getInstituicaoByEmailQueryRequestSchema,
    getInstituicaoByEmailQueryResponseSchema,
} from "./zod/getInstituicaoByEmailSchema.ts";
export {
    getInstituicaoById200Schema,
    getInstituicaoById404Schema,
    getInstituicaoByIdPathParamsSchema,
    getInstituicaoByIdQueryResponseSchema,
} from "./zod/getInstituicaoByIdSchema.ts";
export {
    getInstituicoes200Schema,
    getInstituicoes204Schema,
    getInstituicoesQueryResponseSchema,
} from "./zod/getInstituicoesSchema.ts";
export {
    getPerfilByEstudanteId200Schema,
    getPerfilByEstudanteId404Schema,
    getPerfilByEstudanteIdPathParamsSchema,
    getPerfilByEstudanteIdQueryResponseSchema,
} from "./zod/getPerfilByEstudanteIdSchema.ts";
export {
    getPerfilById200Schema,
    getPerfilById404Schema,
    getPerfilByIdPathParamsSchema,
    getPerfilByIdQueryResponseSchema,
} from "./zod/getPerfilByIdSchema.ts";
export {
    getPublicacao200Schema,
    getPublicacao404Schema,
    getPublicacaoPathParamsSchema,
    getPublicacaoQueryResponseSchema,
} from "./zod/getPublicacaoSchema.ts";
export {
    getPublicacoes200Schema,
    getPublicacoes204Schema,
    getPublicacoes404Schema,
    getPublicacoesQueryParamsSchema,
    getPublicacoesQueryResponseSchema,
} from "./zod/getPublicacoesSchema.ts";
export {
    getTarefaById200Schema,
    getTarefaByIdPathParamsSchema,
    getTarefaByIdQueryResponseSchema,
} from "./zod/getTarefaByIdSchema.ts";
export {
    getTarefasByDisciplina200Schema,
    getTarefasByDisciplinaPathParamsSchema,
    getTarefasByDisciplinaQueryResponseSchema,
} from "./zod/getTarefasByDisciplinaSchema.ts";
export {
    getUsuarioById200Schema,
    getUsuarioById404Schema,
    getUsuarioByIdPathParamsSchema,
    getUsuarioByIdQueryResponseSchema,
} from "./zod/getUsuarioByIdSchema.ts";
export {
    getUsuariosFromInstituicao200Schema,
    getUsuariosFromInstituicao204Schema,
    getUsuariosFromInstituicao404Schema,
    getUsuariosFromInstituicaoPathParamsSchema,
    getUsuariosFromInstituicaoQueryResponseSchema,
} from "./zod/getUsuariosFromInstituicaoSchema.ts";
export { instituicaoCnpjDTOSchema } from "./zod/instituicaoCnpjDTOSchema.ts";
export { instituicaoDetailsDTOSchema } from "./zod/instituicaoDetailsDTOSchema.ts";
export { instituicaoEmailDTOSchema } from "./zod/instituicaoEmailDTOSchema.ts";
export {
    listarArquivos200Schema,
    listarArquivos204Schema,
    listarArquivosPathParamsSchema,
    listarArquivosQueryResponseSchema,
} from "./zod/listarArquivosSchema.ts";
export {
    listarFormacoes200Schema,
    listarFormacoesPathParamsSchema,
    listarFormacoesQueryResponseSchema,
} from "./zod/listarFormacoesSchema.ts";
export {
    listar200Schema,
    listar404Schema,
    listarQueryParamsSchema,
    listarQueryResponseSchema,
} from "./zod/listarSchema.ts";
export {
    login200Schema,
    login400Schema,
    loginMutationRequestSchema,
    loginMutationResponseSchema,
} from "./zod/loginSchema.ts";
export {
    obterComentariosDaPublicacao200Schema,
    obterComentariosDaPublicacao204Schema,
    obterComentariosDaPublicacao404Schema,
    obterComentariosDaPublicacaoQueryParamsSchema,
    obterComentariosDaPublicacaoQueryResponseSchema,
} from "./zod/obterComentariosDaPublicacaoSchema.ts";
export { passwordResetDTOSchema } from "./zod/passwordResetDTOSchema.ts";
export { publicacaoDetailsDTOSchema } from "./zod/publicacaoDetailsDTOSchema.ts";
export { publicacaoSummaryDTOSchema } from "./zod/publicacaoSummaryDTOSchema.ts";
export { registerDTOSchema } from "./zod/registerDTOSchema.ts";
export {
    register201Schema,
    register400Schema,
    registerMutationRequestSchema,
    registerMutationResponseSchema,
} from "./zod/registerSchema.ts";
export {
    removeEstudanteToDisciplina200Schema,
    removeEstudanteToDisciplina404Schema,
    removeEstudanteToDisciplinaMutationResponseSchema,
    removeEstudanteToDisciplinaPathParamsSchema,
    removeEstudanteToDisciplinaQueryParamsSchema,
} from "./zod/removeEstudanteToDisciplinaSchema.ts";
export {
    removePerfilAcessibilidade204Schema,
    removePerfilAcessibilidade404Schema,
    removePerfilAcessibilidadeMutationResponseSchema,
    removePerfilAcessibilidadePathParamsSchema,
} from "./zod/removePerfilAcessibilidadeSchema.ts";
export {
    removerComentario204Schema,
    removerComentario404Schema,
    removerComentarioMutationResponseSchema,
    removerComentarioPathParamsSchema,
} from "./zod/removerComentarioSchema.ts";
export {
    removerFormacao204Schema,
    removerFormacaoMutationResponseSchema,
    removerFormacaoPathParamsSchema,
} from "./zod/removerFormacaoSchema.ts";
export {
    remover204Schema,
    remover404Schema,
    removerMutationResponseSchema,
    removerPathParamsSchema,
} from "./zod/removerSchema.ts";
export {
    removeTarefa200Schema,
    removeTarefaMutationResponseSchema,
    removeTarefaPathParamsSchema,
} from "./zod/removeTarefaSchema.ts";
export {
    removeUsuarioFromInstituicao200Schema,
    removeUsuarioFromInstituicao404Schema,
    removeUsuarioFromInstituicao409Schema,
    removeUsuarioFromInstituicaoMutationResponseSchema,
    removeUsuarioFromInstituicaoPathParamsSchema,
} from "./zod/removeUsuarioFromInstituicaoSchema.ts";
export { requestResetDTOSchema } from "./zod/requestResetDTOSchema.ts";
export {
    responderComentario200Schema,
    responderComentario404Schema,
    responderComentario409Schema,
    responderComentarioMutationRequestSchema,
    responderComentarioMutationResponseSchema,
    responderComentarioQueryParamsSchema,
} from "./zod/responderComentarioSchema.ts";
export {
    responderPublicacao201Schema,
    responderPublicacao404Schema,
    responderPublicacao409Schema,
    responderPublicacaoMutationRequestSchema,
    responderPublicacaoMutationResponseSchema,
    responderPublicacaoQueryParamsSchema,
} from "./zod/responderPublicacaoSchema.ts";
export { respostaAComentarioSummaryDTOSchema } from "./zod/respostaAComentarioSummaryDTOSchema.ts";
export { respostaDTOSchema } from "./zod/respostaDTOSchema.ts";
export { summaryTarefaDTOSchema } from "./zod/summaryTarefaDTOSchema.ts";
export { tarefaDetailsDTOSchema } from "./zod/tarefaDetailsDTOSchema.ts";
export { updateComentarioDTOSchema } from "./zod/updateComentarioDTOSchema.ts";
export { updateDisciplinaDTOSchema } from "./zod/updateDisciplinaDTOSchema.ts";
export {
    updateDisciplina200Schema,
    updateDisciplina404Schema,
    updateDisciplina409Schema,
    updateDisciplinaMutationRequestSchema,
    updateDisciplinaMutationResponseSchema,
    updateDisciplinaPathParamsSchema,
} from "./zod/updateDisciplinaSchema.ts";
export { updateEducadorDTOSchema } from "./zod/updateEducadorDTOSchema.ts";
export {
    updateEducador200Schema,
    updateEducador404Schema,
    updateEducador409Schema,
    updateEducadorMutationRequestSchema,
    updateEducadorMutationResponseSchema,
    updateEducadorPathParamsSchema,
} from "./zod/updateEducadorSchema.ts";
export { updateGestorDTOSchema } from "./zod/updateGestorDTOSchema.ts";
export {
    updateGestor200Schema,
    updateGestor400Schema,
    updateGestor404Schema,
    updateGestorMutationRequestSchema,
    updateGestorMutationResponseSchema,
    updateGestorPathParamsSchema,
} from "./zod/updateGestorSchema.ts";
export { updateInstituicaoDTOSchema } from "./zod/updateInstituicaoDTOSchema.ts";
export {
    updateInstituicao200Schema,
    updateInstituicao404Schema,
    updateInstituicao422Schema,
    updateInstituicaoMutationRequestSchema,
    updateInstituicaoMutationResponseSchema,
    updateInstituicaoPathParamsSchema,
} from "./zod/updateInstituicaoSchema.ts";
export {
    updatePassword200Schema,
    updatePassword400Schema,
    updatePasswordMutationRequestSchema,
    updatePasswordMutationResponseSchema,
} from "./zod/updatePasswordSchema.ts";
export { updatePerfilAcessibilidadeDTOSchema } from "./zod/updatePerfilAcessibilidadeDTOSchema.ts";
export {
    updatePerfilAcessibilidade200Schema,
    updatePerfilAcessibilidade400Schema,
    updatePerfilAcessibilidade404Schema,
    updatePerfilAcessibilidadeMutationRequestSchema,
    updatePerfilAcessibilidadeMutationResponseSchema,
    updatePerfilAcessibilidadePathParamsSchema,
} from "./zod/updatePerfilAcessibilidadeSchema.ts";
export { updatePublicacaoDTOSchema } from "./zod/updatePublicacaoDTOSchema.ts";
export {
    updatePublicacao200Schema,
    updatePublicacao404Schema,
    updatePublicacao409Schema,
    updatePublicacaoMutationRequestSchema,
    updatePublicacaoMutationResponseSchema,
    updatePublicacaoPathParamsSchema,
} from "./zod/updatePublicacaoSchema.ts";
export { updateTarefaDTOSchema } from "./zod/updateTarefaDTOSchema.ts";
export {
    updateTarefa200Schema,
    updateTarefaMutationRequestSchema,
    updateTarefaMutationResponseSchema,
    updateTarefaPathParamsSchema,
} from "./zod/updateTarefaSchema.ts";
export {
    uploadArquivo201Schema,
    uploadArquivo400Schema,
    uploadArquivo404Schema,
    uploadArquivoMutationRequestSchema,
    uploadArquivoMutationResponseSchema,
    uploadArquivoPathParamsSchema,
    uploadArquivoQueryParamsSchema,
} from "./zod/uploadArquivoSchema.ts";
export { usuarioDetailsDTOSchema } from "./zod/usuarioDetailsDTOSchema.ts";
export { usuarioSummaryDTOSchema } from "./zod/usuarioSummaryDTOSchema.ts";
export {
    validateToken200Schema,
    validateToken400Schema,
    validateTokenMutationResponseSchema,
    validateTokenQueryParamsSchema,
} from "./zod/validateTokenSchema.ts";
