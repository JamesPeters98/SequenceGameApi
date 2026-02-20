package com.jamesdpeters.SequenceGame.player;

import com.jamesdpeters.SequenceGame.game.Game;
import com.jamesdpeters.SequenceGame.game.GameRepository;
import io.micrometer.observation.annotation.Observed;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PlayerService {

	private final GameRepository gameRepository;

	@Observed(name = "player.list-games")
	public List<Game> getGames(Player player) {
		return gameRepository.findByPlayer(player);
	}
}
