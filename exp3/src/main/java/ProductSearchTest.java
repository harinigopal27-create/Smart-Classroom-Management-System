import java.time.Duration;
import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.Keys;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import io.github.bonigarcia.wdm.WebDriverManager;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;

public class ProductSearchTest {

    public static void main(String[] args) {

        WebDriver driver = null;

        try {

            // Setup ChromeDriver
            WebDriverManager.chromedriver().setup();

            // Launch Chrome
            driver = new ChromeDriver();

            driver.manage().window().maximize();
            driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));

            WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));

            // Open Amazon
            driver.get("https://www.amazon.in");

            System.out.println("Amazon opened successfully.");

            // Search Product
            WebElement searchBox = wait.until(
                    ExpectedConditions.visibilityOfElementLocated(
                            By.id("twotabsearchtextbox")));

            searchBox.sendKeys("Chocolate");
            searchBox.sendKeys(Keys.ENTER);

            // Wait for search results
            wait.until(ExpectedConditions.visibilityOfElementLocated(
                    By.cssSelector("div[data-component-type='s-search-result']")));

            // Get all products
            List<WebElement> products = driver.findElements(
                    By.cssSelector("div[data-component-type='s-search-result']"));

            System.out.println("-----------------------------------------");

            if (products.size() > 0) {
                System.out.println("Product Search Test : PASSED");
                System.out.println("Products Found : " + products.size());
            } else {
                System.out.println("Product Search Test : FAILED");
            }

            // Take Screenshot
            File src = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);

            Files.copy(src.toPath(),
                    new File("AmazonSearchResult.png").toPath(),
                    StandardCopyOption.REPLACE_EXISTING);

            System.out.println("Screenshot Saved Successfully.");

        } catch (Exception e) {

            System.out.println("Test Failed.");
            e.printStackTrace();

        } finally {

            if (driver != null) {
                driver.quit();
            }

            System.out.println("Browser Closed.");
            System.out.println("Test Completed.");
        }
    }
}