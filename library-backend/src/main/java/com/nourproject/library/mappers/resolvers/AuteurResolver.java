package com.nourproject.library.mappers.resolvers;


import com.nourproject.library.entities.Auteur;
import com.nourproject.library.repositories.AuteurRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j2;
import org.springframework.stereotype.Component;

@Log4j2
@RequiredArgsConstructor
@Component
public class AuteurResolver {
    private final AuteurRepository auteurRepository;

    public Auteur resolve(Long id){
        log.info("resolve auteur with id :"+id);
        return auteurRepository.findById(id).orElseThrow(null);
    }

}
