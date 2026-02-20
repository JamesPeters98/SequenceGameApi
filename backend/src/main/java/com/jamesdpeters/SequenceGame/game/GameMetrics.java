package com.jamesdpeters.SequenceGame.game;

import com.jamesdpeters.SequenceGame.game.exceptions.GameMoveException;
import io.micrometer.core.instrument.DistributionSummary;
import io.micrometer.core.instrument.MeterRegistry;
import org.springframework.stereotype.Component;

@Component
public class GameMetrics {

	private final MeterRegistry meterRegistry;
	private final DistributionSummary playersAtGameStart;

	public GameMetrics(MeterRegistry meterRegistry) {
		this.meterRegistry = meterRegistry;
		this.playersAtGameStart = DistributionSummary.builder("game.players.at.start")
				.baseUnit("players")
				.description("Number of players when a game starts")
				.register(meterRegistry);
	}

	public void recordGameCreated() {
		meterRegistry.counter("game.lifecycle.events", "event", "created").increment();
	}

	public void recordPlayerJoined() {
		meterRegistry.counter("game.lifecycle.events", "event", "player_joined").increment();
	}

	public void recordGameStarted(int playerCount) {
		meterRegistry.counter("game.lifecycle.events", "event", "started").increment();
		playersAtGameStart.record(playerCount);
	}

	public void recordMoveSuccess(MoveAction moveAction) {
		meterRegistry.counter("game.moves.total",
				"outcome", "success",
				"move_type", resolveMoveType(moveAction)
		).increment();
	}

	public void recordMoveFailure(MoveAction moveAction, Throwable throwable) {
		meterRegistry.counter("game.moves.total",
				"outcome", "error",
				"move_type", resolveMoveType(moveAction),
				"error", resolveErrorCode(throwable)
		).increment();
	}

	public void recordOperationFailure(String operation, Throwable throwable) {
		meterRegistry.counter("game.operations.errors",
				"operation", operation,
				"error", resolveErrorCode(throwable)
		).increment();
	}

	public static GameMetrics noop() {
		return NoopGameMetrics.INSTANCE;
	}

	private static String resolveMoveType(MoveAction moveAction) {
		if (moveAction == null || moveAction.card() == null) {
			return "unknown";
		}
		if (moveAction.card().isOneEyedJack()) {
			return "one_eyed_jack";
		}
		if (moveAction.card().isTwoEyedJack()) {
			return "two_eyed_jack";
		}
		return "standard";
	}

	private static String resolveErrorCode(Throwable throwable) {
		if (throwable instanceof GameMoveException gameMoveException) {
			return gameMoveException.getError().name().toLowerCase();
		}
		return throwable.getClass().getSimpleName().toLowerCase();
	}

	private static final class NoopGameMetrics extends GameMetrics {
		private static final GameMetrics INSTANCE = new NoopGameMetrics();

		private NoopGameMetrics() {
			super(new io.micrometer.core.instrument.simple.SimpleMeterRegistry());
		}

		@Override
		public void recordGameCreated() { }

		@Override
		public void recordPlayerJoined() { }

		@Override
		public void recordGameStarted(int playerCount) { }

		@Override
		public void recordMoveSuccess(MoveAction moveAction) { }

		@Override
		public void recordMoveFailure(MoveAction moveAction, Throwable throwable) { }

		@Override
		public void recordOperationFailure(String operation, Throwable throwable) { }
	}
}
