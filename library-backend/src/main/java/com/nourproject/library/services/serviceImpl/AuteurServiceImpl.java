package com.nourproject.library.services.serviceImpl;

import com.nourproject.library.ErrorHandler.NotFoundException;
import com.nourproject.library.dtos.auteur.AuteurDto;
import com.nourproject.library.dtos.Response;
import com.nourproject.library.dtos.auteur.AuteurUpdateDto;
import com.nourproject.library.entities.Auteur;
import com.nourproject.library.mappers.AuteurMapper;
import com.nourproject.library.repositories.AuteurRepository;
import com.nourproject.library.services.AuteurService;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
@RequiredArgsConstructor
public class AuteurServiceImpl implements AuteurService {
    private final AuteurRepository auteurRepository;
    private final AuteurMapper auteurMapper;
    @PersistenceContext
    private EntityManager entityManager;

    public Response getAll(){
        List<AuteurDto> auteurs=auteurRepository.findAll().stream().map(auteurMapper::auteurToDto).toList();
    return Response.builder()
            .status(200)
            .message("auteurs getted succefully success")
            .auteurs(auteurs)
            .build();
    }
    public Response getOne(Long id){
        AuteurDto auteur= auteurRepository.findById(id).map(auteurMapper::auteurToDto).orElseThrow(()->new NotFoundException("auteur with id "+id+"not found"));
        return Response.builder()
                .status(200)
                .message("auteur getted succefully success")
                .auteur(auteur)
                .build();
    }
    public  Response save(AuteurDto dto){
         AuteurDto auteur= auteurMapper.auteurToDto(auteurRepository.save(auteurMapper.dtotoAuteur(dto)));
        return Response.builder()
                .status(200)
                .message("auteur created succefully success")
                .auteur(auteur)
                .build();
    }
   public  Response update(Long id, AuteurUpdateDto auteurUpdateDto){
        Auteur auteur=auteurRepository.findById(id).orElseThrow(()->new NotFoundException("auteur with id: "+id+"not found"));
        auteurMapper.updateAuteur(auteurUpdateDto,auteur);
        Auteur updatedAuteur=auteurRepository.save(auteur);
        return Response.builder()
                .status(200)
                .message("auteur with id:"+id+" updated succefully success")
                .auteur(auteurMapper.auteurToDto(updatedAuteur))
                .build();
    }


    @Transactional
    public Response delete (Long id){
        Auteur auteur=auteurRepository.findById(id).orElseThrow(()->new NotFoundException("auteur with id "+id+"not found"));
        auteurRepository.delete(auteur);
        resetAutoIncrementId();
        return Response.builder()
                .status(200)
                .message("auteur with id : "+id+" deleted succefully success")
                .auteur(auteurMapper.auteurToDto(auteur))
                .build();
    }

@Transactional
    void resetAutoIncrementId(){
      try{  if(auteurRepository.count()==0){
            entityManager.createNativeQuery("ALTER TABLE auteur AUTO_INCREMENT=1").executeUpdate();
        }}catch(Exception e){
          e.printStackTrace();
          throw new NotFoundException("error in reset auto increment id");
      }

    }


}
