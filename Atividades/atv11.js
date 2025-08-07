function processarAlunos (alunos){
    const mediaAlunos = {};
    let maiorMedia = 0;
    let alunoComMaiorMedia = null;

    for (const aluno of alunos){
        const somaNotas = aluno.notas.reduce((acc, nota) => acc + nota, 0);
        const media = somaNotas / aluno.notas.length;
        mediasAlunos ['${aluno.nome} ${aluno.sobrenome}'] = media;

        if(media > maiorMedia){
            maiorMedia = media;
            alunoComMaiorMedia = '${aluno.nome} ${aluno.sobrenome}';
        }
    }
    return {
        mediasPorAluno: mediasAlunos,
        maiorMedia: maiorMedia,
        alunoComMaiorMedia: alunoComMaiorMedia
    };
}
