package net.coxford.status;

import java.io.IOException;
import org.bukkit.event.EventHandler;
import org.bukkit.event.EventPriority;
import org.bukkit.event.Listener;
import org.bukkit.event.player.PlayerJoinEvent;
import org.bukkit.event.player.PlayerQuitEvent;
import org.bukkit.plugin.java.JavaPlugin;

/**
 * Serves the online player count over HTTP so coxford.net can show whether the
 * server is up. See StatusServer for what it answers.
 *
 * The count is read on the main thread and handed to the HTTP threads as an
 * immutable snapshot, so they never touch Bukkit themselves. It is read once a
 * second (which also shows the server is still ticking) and right after
 * anyone joins or leaves, which is pushed to the site straight away.
 */
public final class CoxfordStatus extends JavaPlugin implements Listener {

  private volatile StatusServer.Snapshot snapshot;
  private StatusServer server;

  @Override
  public void onEnable() {
    saveDefaultConfig();
    String bind = getConfig().getString("bind", "0.0.0.0");
    int port = getConfig().getInt("port", 25580);

    refresh();
    try {
      server = new StatusServer(bind, port, () -> snapshot);
      server.start();
      getLogger().info("Serving the player count on http://" + bind + ":" + port + "/");
    } catch (IOException e) {
      getLogger().severe("Couldn't listen on " + bind + ":" + port + ": " + e.getMessage());
      getServer().getPluginManager().disablePlugin(this);
      return;
    }

    getServer().getScheduler().runTaskTimer(this, this::refresh, 20L, 20L);
    getServer().getPluginManager().registerEvents(this, this);
  }

  @Override
  public void onDisable() {
    if (server != null) {
      server.stop();
      server = null;
    }
  }

  // A leaving player is still in the online list while PlayerQuitEvent runs,
  // so both events recount on the next tick, once the list is up to date.
  @EventHandler(priority = EventPriority.MONITOR)
  public void onJoin(PlayerJoinEvent event) {
    getServer().getScheduler().runTask(this, this::refreshAndPublish);
  }

  @EventHandler(priority = EventPriority.MONITOR)
  public void onQuit(PlayerQuitEvent event) {
    getServer().getScheduler().runTask(this, this::refreshAndPublish);
  }

  private void refresh() {
    snapshot = new StatusServer.Snapshot(
        getServer().getOnlinePlayers().size(),
        getServer().getMaxPlayers(),
        System.currentTimeMillis());
  }

  private void refreshAndPublish() {
    refresh();
    if (server != null) {
      server.publish();
    }
  }
}
