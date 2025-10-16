package com.nourproject.library.services.serviceImpl;

import com.nourproject.library.ErrorHandler.NotFoundException;
import com.nourproject.library.dtos.Response;
import com.nourproject.library.dtos.livre.LivreDto;
import com.nourproject.library.dtos.livre.LivreUpdateDto;
import com.nourproject.library.entities.Livre;
import com.nourproject.library.mappers.LivreMapper;
import com.nourproject.library.repositories.LivreRepository;
import com.nourproject.library.services.LivreService;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
@RequiredArgsConstructor
public class LivreServiceImpl implements LivreService {
    private final LivreRepository livreRepository;
    private final LivreMapper livreMapper;
    @PersistenceContext
    private EntityManager entityManager;

    public Response getAll(){
        List<LivreDto> livres=livreRepository.findAll().stream().map(livreMapper::livreToDto).toList();
        return Response.builder()
                .status(200)
                .message("livres getted succefully success")
                .livres(livres)
                .build();
    }
    public Response getOne(Long id){
        LivreDto livreDto= livreRepository.findById(id).map(livreMapper::livreToDto).orElseThrow(()->new NotFoundException("livre with id "+id+"not found"));
        return Response.builder()
                .status(200)
                .message("livre getted succefully success")
                .livre(livreDto)
                .build();
    }
    public  Response save(LivreDto dto){
        LivreDto livreDto= livreMapper.livreToDto(livreRepository.save(livreMapper.dtotoLivre(dto)));
        return Response.builder()
                .status(200)
                .message("livre created succefully success")
                .livre(livreDto)
                .build();
    }
    public  Response update(Long id, LivreUpdateDto livreUpdateDto){
        Livre livre=livreRepository.findById(id).orElseThrow(()->new NotFoundException("auteur with id: "+id+"not found"));
        livreMapper.updateLivre(livreUpdateDto,livre);
        Livre updateLivre=livreRepository.save(livre);
        return Response.builder()
                .status(200)
                .message("livre with id:"+id+" updated succefully success")
                .livre(livreMapper.livreToDto(updateLivre))
                .build();
    }


    @Transactional
    public Response delete (Long id){
        Livre livre=livreRepository.findById(id).orElseThrow(()->new NotFoundException("livre with id "+id+"not found"));
        livreRepository.delete(livre);
        resetAutoIncrementId();
        return Response.builder()
                .status(200)
                .message("livre with id : "+id+" deleted succefully success")
                .livre(livreMapper.livreToDto(livre))
                .build();
    }

    @Transactional
    void resetAutoIncrementId(){
        try{  if(livreRepository.count()==0){
            entityManager.createNativeQuery("ALTER TABLE livre AUTO_INCREMENT=1").executeUpdate();
        }}catch(Exception e){
            e.printStackTrace();
            throw new NotFoundException("error in reset auto increment id");
        }

    }


}
